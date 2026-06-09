"""MCP Wrapper: manages NDJSON subprocess, exposes MCP tools + notifications."""

from __future__ import annotations

import asyncio
import json
import sys
import time
from contextlib import asynccontextmanager
from io import TextIOWrapper
from typing import Any

import anyio
from mcp.server.lowlevel import Server
from mcp.shared.message import SessionMessage
from mcp.types import JSONRPCMessage, Notification, TextContent, Tool

from .config import AppConfig, load_config
from .logger import get_logger

logger = get_logger("mcp")

_RING_MAX = 500
_RESTART_MAX = 3
_RESTART_BASE_DELAY = 2.0
_BILIBILI_HEARTBEAT_TIMEOUT = 120.0

_PSEUDO_EVENTS: dict[str, dict[str, Any]] = {
    "danmaku": {
        "type": "danmaku",
        "data": {"uname": "__health_check__", "msg": "health check pseudo event"},
        "priority": 0,
        "is_pseudo": True,
    },
    "gift": {
        "type": "gift",
        "data": {"uname": "__health_check__", "gift_name": "health check", "num": 1, "total_coin": 0},
        "priority": 0,
        "is_pseudo": True,
    },
    "guard_buy": {
        "type": "guard_buy",
        "data": {"uname": "__health_check__", "toast_msg": "health check pseudo event"},
        "priority": 0,
        "is_pseudo": True,
    },
    "super_chat": {
        "type": "super_chat",
        "data": {"uname": "__health_check__", "message": "health check pseudo event", "price": 0},
        "priority": 0,
        "is_pseudo": True,
    },
    "super_chat_delete": {
        "type": "super_chat_delete",
        "data": {"ids": [-1]},
        "priority": 0,
        "is_pseudo": True,
    },
    "entry_effect": {
        "type": "entry_effect",
        "data": {"uname": "__health_check__", "guard_level": 0},
        "priority": 0,
        "is_pseudo": True,
    },
    "interact": {
        "type": "interact",
        "data": {"uname": "__health_check__"},
        "priority": 0,
        "is_pseudo": True,
    },
    "heartbeat": {
        "type": "heartbeat",
        "data": {"popularity": 0},
        "priority": 0,
        "is_pseudo": True,
    },
}


class _SessionHolder:
    """Holds the current ServerSession reference for background notification tasks."""

    def __init__(self) -> None:
        self.session: Any = None
        self.ready = asyncio.Event()


class BiliMcpServer(Server):
    """Low-level MCP Server that wraps the bilibili-live-bridge NDJSON pipeline."""

    def __init__(self, config_path: str) -> None:
        super().__init__(
            name="bilibili-live-bridge",
            version="0.1.0",
            instructions=(
                "B站直播弹幕管道 MCP 接口。"
                "通过 bilibili_get_recent_events 查询缓冲事件，"
                "高优先级事件（SC、上舰、舰长进场）通过 bilibili/high-priority-event 通知实时推送。"
            ),
            lifespan=BiliMcpServer._lifespan,
        )
        self._config_path = config_path
        self._config: AppConfig | None = None
        self._session_holder = _SessionHolder()
        self._started_at = time.time()
        self._restart_count = 0
        self._last_bilibili_heartbeat_at: float | None = None
        self._ring: list[dict[str, Any]] = []
        self._ring_lock = asyncio.Lock()
        self._notify_queue: asyncio.Queue[dict[str, Any]] = asyncio.Queue()
        self._subprocess: asyncio.subprocess.Process | None = None

        self._register_handlers()

    # ── lifespan (static so @asynccontextmanager doesn't interfere with self) ─

    @staticmethod
    @asynccontextmanager
    async def _lifespan(server: BiliMcpServer) -> dict[str, Any]:
        """Start NDJSON subprocess and background tasks."""
        server._config = load_config(server._config_path)
        logger.info(
            "MCP server starting, room={room}", room=server._config.connection.room_id
        )

        await server._start_ndjson_process()

        try:
            async with anyio.create_task_group() as tg:
                tg.start_soon(server._read_ndjson)
                tg.start_soon(server._notification_pump)
                yield {"room_id": server._config.connection.room_id}
        finally:
            await server._stop_ndjson_process()
            server._session_holder.session = None
            server._session_holder.ready.clear()

    # ── handler registration ──────────────────────────────────────────

    def _register_handlers(self) -> None:
        @self.list_tools()
        async def handle_list_tools(_req: Any = None) -> list[Tool]:
            return [
                Tool(
                    name="bilibili_get_recent_events",
                    description="获取最近 N 秒内的 B 站直播间事件（弹幕、礼物、SC、上舰、进场等），结果按优先级降序排列",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "since_seconds": {
                                "type": "integer",
                                "description": "查询最近多少秒内的事件，默认 60",
                                "default": 60,
                            },
                        },
                    },
                ),
                Tool(
                    name="bilibili_health_check",
                    description="健康检查：Layer 1 伪事件往返验证 MCP 传输层，Layer 2 检查 B站 API 连接状态",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "pseudo_event_type": {
                                "type": "string",
                                "description": "请求返回的伪事件类型（8 种之一：danmaku/gift/guard_buy/super_chat/super_chat_delete/entry_effect/interact/heartbeat）",
                                "enum": list(_PSEUDO_EVENTS.keys()),
                            },
                        },
                        "required": ["pseudo_event_type"],
                    },
                ),
            ]

        @self.call_tool()
        async def handle_call_tool(name: str, arguments: dict[str, Any]) -> list[TextContent]:
            if name == "bilibili_get_recent_events":
                return await self._handle_get_recent_events(arguments)
            if name == "bilibili_health_check":
                return await self._handle_health_check(arguments)
            return [TextContent(type="text", text=f"Unknown tool: {name}")]

    # ── tool implementations ──────────────────────────────────────────

    async def _handle_get_recent_events(self, args: dict[str, Any]) -> list[TextContent]:
        since_seconds = args.get("since_seconds", 60)
        now = time.time()
        cutoff = now - since_seconds

        async with self._ring_lock:
            filtered = [e for e in self._ring if e.get("timestamp", 0) >= cutoff]
            filtered.sort(key=lambda e: e.get("priority", 0), reverse=True)

        if not filtered:
            return [TextContent(type="text", text="（最近没有直播间事件）")]

        lines: list[str] = []
        for event in filtered:
            etype = event.get("type", "unknown")
            data = event.get("data") or {}
            priority = event.get("priority", 0)
            label = _event_type_label(etype, priority)
            detail = _format_event_detail(etype, data)
            lines.append(f"[{label}] {detail}" if detail else f"[{label}] {json.dumps(data, ensure_ascii=False)}")

        return [TextContent(type="text", text="\n".join(lines))]

    # ── health check ────────────────────────────────────────────────────

    async def _handle_health_check(self, args: dict[str, Any]) -> list[TextContent]:
        pseudo_type = args.get("pseudo_event_type", "")
        if pseudo_type not in _PSEUDO_EVENTS:
            return [TextContent(
                type="text",
                text=json.dumps({"error": f"Unknown pseudo_event_type: {pseudo_type}"}),
            )]

        pseudo = dict(_PSEUDO_EVENTS[pseudo_type])
        pseudo["timestamp"] = time.time()

        subprocess_alive = (
            self._subprocess is not None and self._subprocess.returncode is None
        )

        bilibili_connected = False
        last_bilibili_heartbeat_age: float | None = None
        if self._last_bilibili_heartbeat_at is not None:
            last_bilibili_heartbeat_age = time.time() - self._last_bilibili_heartbeat_at
            bilibili_connected = last_bilibili_heartbeat_age < _BILIBILI_HEARTBEAT_TIMEOUT

        status: str
        if subprocess_alive and self._restart_count == 0 and bilibili_connected:
            status = "healthy"
        else:
            status = "degraded"

        resp = {
            "status": status,
            "uptime_seconds": time.time() - self._started_at,
            "room_id": self._config.room_id if self._config else None,
            "ring_size": len(self._ring),
            "layer1": {"pseudo_event": pseudo},
            "layer2": {
                "bilibili_connected": bilibili_connected,
                "last_bilibili_heartbeat_age_seconds": last_bilibili_heartbeat_age,
            },
            "subprocess_alive": subprocess_alive,
            "restart_count": self._restart_count,
        }
        return [TextContent(type="text", text=json.dumps(resp, ensure_ascii=False))]

    # ── subprocess management ─────────────────────────────────────────

    async def _start_ndjson_process(self) -> None:
        assert self._config is not None
        self._subprocess = await asyncio.create_subprocess_exec(
            sys.executable,
            "-m",
            "bilibili_live_bridge",
            "--config",
            self._config_path,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
        )
        assert self._subprocess.stderr is not None
        try:
            line = await asyncio.wait_for(
                self._subprocess.stderr.readline(),
                timeout=15.0,
            )
        except asyncio.TimeoutError:
            logger.error("NDJSON process did not emit READY within 15s")
            await self._stop_ndjson_process()
            raise RuntimeError("NDJSON process READY timeout")

        if not line:
            await self._stop_ndjson_process()
            raise RuntimeError("NDJSON process exited before READY")

        decoded = line.decode("utf-8").strip()
        if "READY" in decoded:
            logger.info("NDJSON process ready: {msg}", msg=decoded)
        else:
            logger.warn("Unexpected stderr waiting for READY: {msg}", msg=decoded)
        # Verify process is still alive
        if self._subprocess.returncode is not None:
            await self._stop_ndjson_process()
            raise RuntimeError(
                f"NDJSON process exited with code {self._subprocess.returncode} after READY"
            )

    async def _stop_ndjson_process(self) -> None:
        if self._subprocess is None:
            return
        proc = self._subprocess
        self._subprocess = None
        try:
            proc.terminate()
            try:
                await asyncio.wait_for(proc.wait(), timeout=5.0)
            except asyncio.TimeoutError:
                logger.warn("NDJSON process did not exit, killing")
                proc.kill()
                await asyncio.wait_for(proc.wait(), timeout=5.0)
        except ProcessLookupError:
            logger.info("NDJSON process already exited")
        except Exception as exc:
            logger.error("Error stopping NDJSON process: {err}", err=exc)
        logger.info("NDJSON process stopped")

    # ── background tasks ──────────────────────────────────────────────

    async def _read_ndjson(self) -> None:
        """Read NDJSON lines from subprocess stdout, push into ring buffer + notify queue."""
        restart_count = 0

        while True:
            assert self._subprocess is not None
            assert self._subprocess.stdout is not None
            line = await self._subprocess.stdout.readline()
            if not line:
                if restart_count < _RESTART_MAX:
                    restart_count += 1
                    self._restart_count += 1
                    delay = _RESTART_BASE_DELAY ** restart_count
                    logger.warn(
                        "NDJSON process exited, restart {n}/{max} in {d:.1f}s",
                        n=restart_count, max=_RESTART_MAX, d=delay,
                    )
                    await asyncio.sleep(delay)
                    try:
                        await self._start_ndjson_process()
                    except Exception:
                        logger.error("Failed to restart NDJSON process, giving up")
                        break
                    continue
                break

            try:
                event: dict[str, Any] = json.loads(line.decode("utf-8"))
            except json.JSONDecodeError:
                logger.warn("Invalid NDJSON line: {line}", line=line[:100])
                continue

            # Track B站 heartbeat for Layer 2 health check
            if event.get("type") == "heartbeat":
                self._last_bilibili_heartbeat_at = time.time()

            # Ring buffer
            async with self._ring_lock:
                self._ring.append(event)
                if len(self._ring) > _RING_MAX:
                    self._ring = self._ring[-_RING_MAX:]

            # High-priority events → notification queue
            priority = event.get("priority", 0)
            if priority >= 15:
                await self._notify_queue.put(event)

    async def _notification_pump(self) -> None:
        """Send high-priority events as MCP notifications."""
        while True:
            event = await self._notify_queue.get()
            # Wait for session to become available (client connects)
            try:
                await asyncio.wait_for(self._session_holder.ready.wait(), timeout=30.0)
            except asyncio.TimeoutError:
                logger.warn("Timed out waiting for MCP session, dropping event type={type}",
                            type=event.get("type"))
                continue

            session = self._session_holder.session
            if session is None:
                logger.warn("Session cleared while pumping, dropping event type={type}",
                            type=event.get("type"))
                continue

            try:
                notification = Notification[dict[str, Any], str](
                    method="bilibili/high-priority-event",
                    params=event,
                )
                await session.send_notification(notification)
                logger.debug("sent notification: type={type}", type=event.get("type"))
            except Exception:
                logger.error("Failed to send notification type={type}", type=event.get("type"))

    # ── session capture ───────────────────────────────────────────────

    async def _handle_message(
        self,
        message: Any,
        session: Any,
        lifespan_context: Any,
        raise_exceptions: bool = False,
    ) -> None:
        if self._session_holder.session is None:
            self._session_holder.session = session
            self._session_holder.ready.set()
            logger.info("MCP session captured for notification pump")
        await super()._handle_message(message, session, lifespan_context, raise_exceptions)


# ── stdio transport ─────────────────────────────────────────────────────


@asynccontextmanager
async def _stdio_server(
    stdin: anyio.AsyncFile[str] | None = None,
    stdout: anyio.AsyncFile[str] | None = None,
):
    """Server transport for stdio, adapted from mcp.server.stdio."""
    if not stdin:
        stdin = anyio.wrap_file(TextIOWrapper(sys.stdin.buffer, encoding="utf-8", errors="replace"))
    if not stdout:
        stdout = anyio.wrap_file(TextIOWrapper(sys.stdout.buffer, encoding="utf-8"))

    read_stream_writer, read_stream = anyio.create_memory_object_stream(0)
    write_stream, write_stream_reader = anyio.create_memory_object_stream(0)

    async def _stdin_reader() -> None:
        try:
            async with read_stream_writer:
                async for line in stdin:
                    try:
                        message = JSONRPCMessage.model_validate_json(line)
                    except Exception as exc:
                        await read_stream_writer.send(exc)
                        continue
                    await read_stream_writer.send(SessionMessage(message))
        except anyio.ClosedResourceError:
            await anyio.lowlevel.checkpoint()

    async def _stdout_writer() -> None:
        try:
            async with write_stream_reader:
                async for session_message in write_stream_reader:
                    json_str = session_message.message.model_dump_json(
                        by_alias=True, exclude_none=True
                    )
                    await stdout.write(json_str + "\n")
                    await stdout.flush()
        except anyio.ClosedResourceError:
            await anyio.lowlevel.checkpoint()

    async with anyio.create_task_group() as tg:
        tg.start_soon(_stdin_reader)
        tg.start_soon(_stdout_writer)
        yield read_stream, write_stream
        tg.cancel_scope.cancel()


# ── public entry point ──────────────────────────────────────────────────


async def run_mcp_server(config_path: str) -> None:
    """Run the MCP server on stdio."""
    server = BiliMcpServer(config_path)
    async with _stdio_server() as (read_stream, write_stream):
        init_options = server.create_initialization_options()
        await server.run(read_stream, write_stream, init_options, raise_exceptions=True)


# ── event formatting ───────────────────────────────────────────────────


def _event_type_label(etype: str, priority: int) -> str:
    labels: dict[str, str] = {
        "danmaku": "弹幕",
        "gift": "礼物",
        "guard_buy": "舰长",
        "super_chat": "SC",
        "super_chat_delete": "SC删除",
        "entry_effect": "进场",
        "interact": "互动",
        "heartbeat": "心跳",
    }
    base = labels.get(etype, etype)
    if priority >= 30:
        return f"!!! {base}"
    if priority >= 20:
        return f"!! {base}"
    if priority >= 15:
        return f"! {base}"
    return base


def _format_event_detail(etype: str, data: dict[str, Any]) -> str:
    uname = data.get("uname", "")
    msg = data.get("msg", "") or data.get("message", "")

    if etype == "danmaku":
        return f"{uname}: {msg}"
    if etype == "gift":
        gift_name = data.get("gift_name", "")
        num = data.get("num", 1)
        total = data.get("total_coin", 0)
        yuan = total / 1000
        return f"{uname} 赠送 {gift_name} x{num} (¥{yuan:.1f})"
    if etype == "guard_buy":
        toast = data.get("toast_msg", "")
        return toast if toast else f"{uname} 开通了舰长"
    if etype == "super_chat":
        price = data.get("price", 0)
        return f"¥{price} {uname}: {msg}"
    if etype == "super_chat_delete":
        ids = data.get("ids", [])
        return f"IDs: {ids}"
    if etype == "entry_effect":
        guard_level = data.get("guard_level", 0)
        guard_names = {0: "普通", 1: "总督", 2: "提督", 3: "舰长"}
        guard_name = guard_names.get(guard_level, str(guard_level))
        return f"{uname} ({guard_name}) 进入直播间"
    if etype == "interact":
        return uname
    if etype == "heartbeat":
        pop = data.get("popularity", 0)
        return f"人气值: {pop}"
    return ""


# ── CLI entry ──────────────────────────────────────────────────────────


def main() -> None:
    """Entry point for `python -m bilibili_live_bridge.mcp_server --config ...`"""
    import argparse

    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(description="B站直播弹幕 MCP Server")
    parser.add_argument("--config", required=True, help="TOML 配置文件路径")
    args = parser.parse_args()

    anyio.run(run_mcp_server, args.config)


if __name__ == "__main__":
    main()

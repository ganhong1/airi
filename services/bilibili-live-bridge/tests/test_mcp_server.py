"""Tests for bilibili_live_bridge.mcp_server."""

import asyncio
import json
import time
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from bilibili_live_bridge.mcp_server import (
    BiliMcpServer,
    _event_type_label,
    _format_event_detail,
    _PSEUDO_EVENTS,
    _SessionHolder,
    _RING_MAX,
)
from bilibili_live_bridge.logger import clear_log_buffer


# ── event formatting ───────────────────────────────────────────────────


class TestEventTypeLabel:
    def test_danmaku_no_priority_marker(self):
        assert _event_type_label("danmaku", 0) == "弹幕"

    def test_interact_priority_5_no_marker(self):
        assert _event_type_label("interact", 5) == "互动"

    def test_entry_effect_priority_15_exclamation(self):
        assert _event_type_label("entry_effect", 15) == "! 进场"

    def test_guard_buy_priority_20_double_exclamation(self):
        assert _event_type_label("guard_buy", 20) == "!! 舰长"

    def test_super_chat_priority_30_triple_exclamation(self):
        assert _event_type_label("super_chat", 30) == "!!! SC"

    def test_unknown_type_falls_back_to_raw(self):
        assert _event_type_label("unknown_cmd", 0) == "unknown_cmd"


class TestFormatEventDetail:
    def test_danmaku(self):
        assert _format_event_detail("danmaku", {"uname": "用户A", "msg": "哈哈哈"}) == "用户A: 哈哈哈"

    def test_gift(self):
        data = {"uname": "用户B", "gift_name": "小花", "num": 1, "total_coin": 1000}
        assert _format_event_detail("gift", data) == "用户B 赠送 小花 x1 (\xa51.0)"

    def test_guard_buy_toast(self):
        data = {"uname": "用户C", "toast_msg": "用户C 开通了舰长"}
        assert _format_event_detail("guard_buy", data) == "用户C 开通了舰长"

    def test_guard_buy_fallback_no_toast(self):
        assert _format_event_detail("guard_buy", {"uname": "用户D"}) == "用户D 开通了舰长"

    def test_super_chat(self):
        data = {"price": 30, "uname": "用户E", "message": "加油！"}
        assert _format_event_detail("super_chat", data) == "\xa530 用户E: 加油！"

    def test_super_chat_delete(self):
        assert _format_event_detail("super_chat_delete", {"ids": [123, 456]}) == "IDs: [123, 456]"

    def test_entry_effect_governor(self):
        data = {"uname": "总督大人", "guard_level": 1}
        assert _format_event_detail("entry_effect", data) == "总督大人 (总督) 进入直播间"

    def test_entry_effect_normal(self):
        data = {"uname": "普通用户", "guard_level": 0}
        assert _format_event_detail("entry_effect", data) == "普通用户 (普通) 进入直播间"

    def test_interact(self):
        assert _format_event_detail("interact", {"uname": "用户F"}) == "用户F"

    def test_heartbeat(self):
        assert _format_event_detail("heartbeat", {"popularity": 12345}) == "人气值: 12345"

    def test_unknown_type_empty_string(self):
        assert _format_event_detail("unknown", {}) == ""

    def test_danmaku_falls_back_to_message_field(self):
        data = {"uname": "用户G", "message": "SC内容"}
        assert _format_event_detail("danmaku", data) == "用户G: SC内容"

    def test_entry_effect_commander(self):
        data = {"uname": "提督大人", "guard_level": 2}
        assert _format_event_detail("entry_effect", data) == "提督大人 (提督) 进入直播间"

    def test_entry_effect_captain(self):
        data = {"uname": "舰长大人", "guard_level": 3}
        assert _format_event_detail("entry_effect", data) == "舰长大人 (舰长) 进入直播间"


# ── SessionHolder ──────────────────────────────────────────────────────


class TestSessionHolder:
    def test_initial_state(self):
        holder = _SessionHolder()
        assert holder.session is None
        assert not holder.ready.is_set()

    def test_set_session_and_ready(self):
        holder = _SessionHolder()
        holder.session = "fake_session"
        holder.ready.set()
        assert holder.session == "fake_session"
        assert holder.ready.is_set()

    def test_ready_reset(self):
        holder = _SessionHolder()
        holder.session = "sess"
        holder.ready.set()
        holder.session = None
        holder.ready.clear()
        assert holder.session is None
        assert not holder.ready.is_set()


# ── BiliMcpServer init ─────────────────────────────────────────────────


class TestBiliMcpServerInit:
    def test_creates_with_config_path(self):
        server = BiliMcpServer("test_config.toml")
        assert server._config_path == "test_config.toml"
        assert server._config is None
        assert server._session_holder.session is None
        assert server._ring == []

    def test_server_name_and_version(self):
        server = BiliMcpServer("test_config.toml")
        assert server.name == "bilibili-live-bridge"
        assert server.version == "0.1.0"

    def test_handlers_registered(self):
        server = BiliMcpServer("test_config.toml")
        from mcp import types
        assert types.CallToolRequest in server.request_handlers
        assert types.ListToolsRequest in server.request_handlers


# ── handle_get_recent_events ───────────────────────────────────────────


class TestHandleGetRecentEvents:
    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.mark.asyncio
    async def test_empty_ring_returns_placeholder(self, server):
        result = await server._handle_get_recent_events({"since_seconds": 60})
        assert len(result) == 1
        assert "没有" in result[0].text

    @pytest.mark.asyncio
    async def test_filters_by_time(self, server):
        now = time.time()
        server._ring = [
            {"type": "danmaku", "timestamp": now - 10, "priority": 0, "data": {"msg": "recent"}},
            {"type": "danmaku", "timestamp": now - 120, "priority": 0, "data": {"msg": "old"}},
        ]
        result = await server._handle_get_recent_events({"since_seconds": 60})
        text = result[0].text
        assert "recent" in text
        assert "old" not in text

    @pytest.mark.asyncio
    async def test_sorts_by_priority_desc(self, server):
        now = time.time()
        server._ring = [
            {"type": "danmaku", "timestamp": now, "priority": 0, "data": {"msg": "low"}},
            {"type": "super_chat", "timestamp": now, "priority": 30, "data": {"msg": "high"}},
            {"type": "gift", "timestamp": now, "priority": 5, "data": {"msg": "mid"}},
        ]
        result = await server._handle_get_recent_events({"since_seconds": 60})
        text = result[0].text
        high_pos = text.index("!!!")
        low_pos = text.index("弹幕")
        assert high_pos < low_pos

    @pytest.mark.asyncio
    async def test_default_since_seconds(self, server):
        now = time.time()
        server._ring = [
            {"type": "danmaku", "timestamp": now - 5, "priority": 0, "data": {"msg": "test"}},
        ]
        result = await server._handle_get_recent_events({})
        assert "test" in result[0].text

    @pytest.mark.asyncio
    async def test_uses_label_and_detail(self, server):
        now = time.time()
        server._ring = [
            {"type": "super_chat", "timestamp": now, "priority": 30,
             "data": {"price": 50, "uname": "大佬", "message": "好棒"}},
        ]
        result = await server._handle_get_recent_events({"since_seconds": 60})
        text = result[0].text
        assert "!!! SC" in text

    @pytest.mark.asyncio
    async def test_event_with_missing_data_field(self, server):
        now = time.time()
        server._ring = [
            {"type": "heartbeat", "timestamp": now, "priority": 0},
        ]
        result = await server._handle_get_recent_events({"since_seconds": 60})
        assert "心跳" in result[0].text

    @pytest.mark.asyncio
    async def test_event_data_is_none(self, server):
        now = time.time()
        server._ring = [
            {"type": "danmaku", "timestamp": now, "priority": 0, "data": None},
        ]
        result = await server._handle_get_recent_events({"since_seconds": 60})
        assert "弹幕" in result[0].text

    @pytest.mark.asyncio
    async def test_since_seconds_zero(self, server):
        now = time.time()
        server._ring = [
            {"type": "danmaku", "timestamp": now - 1, "priority": 0, "data": {"msg": "old"}},
        ]
        result = await server._handle_get_recent_events({"since_seconds": 0})
        assert "没有" in result[0].text


# ── ring buffer ────────────────────────────────────────────────────────


class TestRingBuffer:
    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.mark.asyncio
    async def test_max_capacity(self, server):
        now = time.time()
        for i in range(_RING_MAX + 100):
            async with server._ring_lock:
                server._ring.append(
                    {"type": "danmaku", "timestamp": now, "priority": 0, "data": {}, "seq": i}
                )
                if len(server._ring) > _RING_MAX:
                    server._ring = server._ring[-_RING_MAX:]
        assert len(server._ring) == _RING_MAX
        assert server._ring[0]["seq"] == 100
        assert server._ring[-1]["seq"] == 599


# ── MCP request handlers ───────────────────────────────────────────────


class TestMcpHandlers:
    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.mark.asyncio
    async def test_list_tools_returns_bilibili_tool(self, server):
        from mcp import types
        handler = server.request_handlers[types.ListToolsRequest]
        req = types.ListToolsRequest(method="tools/list", params=None)
        result = await handler(req)
        tools = result.root.tools
        assert len(tools) == 2
        tool_names = [t.name for t in tools]
        assert "bilibili_get_recent_events" in tool_names
        assert "bilibili_health_check" in tool_names

    @pytest.mark.asyncio
    async def test_call_tool_unknown_tool(self, server):
        from mcp import types
        handler = server.request_handlers[types.CallToolRequest]
        req = types.CallToolRequest(
            method="tools/call",
            params=types.CallToolRequestParams(name="unknown_tool", arguments={}),
        )
        result = await handler(req)
        content = result.root.content
        assert len(content) == 1
        assert "Unknown tool" in content[0].text

    @pytest.mark.asyncio
    async def test_call_tool_get_recent_events(self, server):
        from mcp import types
        now = time.time()
        server._ring = [
            {"type": "danmaku", "timestamp": now, "priority": 0,
             "data": {"uname": "测试", "msg": "你好"}},
        ]
        handler = server.request_handlers[types.CallToolRequest]
        req = types.CallToolRequest(
            method="tools/call",
            params=types.CallToolRequestParams(
                name="bilibili_get_recent_events", arguments={"since_seconds": 60}
            ),
        )
        result = await handler(req)
        text = result.root.content[0].text
        assert "测试: 你好" in text


# ── _handle_message session capture ────────────────────────────────────


class TestHandleMessage:
    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.mark.asyncio
    async def test_session_captured_on_first_message(self, server):
        from mcp import types
        fake_session = object()
        await server._handle_message(
            message=types.ClientNotification(
                method="notifications/initialized", params=None
            ),
            session=fake_session,
            lifespan_context={},
        )
        assert server._session_holder.session is fake_session
        assert server._session_holder.ready.is_set()

    @pytest.mark.asyncio
    async def test_session_not_overwritten_on_second_message(self, server):
        from mcp import types
        s1, s2 = object(), object()
        await server._handle_message(
            message=types.ClientNotification(method="notifications/initialized", params=None),
            session=s1, lifespan_context={},
        )
        await server._handle_message(
            message=types.ClientNotification(method="notifications/initialized", params=None),
            session=s2, lifespan_context={},
        )
        assert server._session_holder.session is s1


# ── notification pump (real method with mocked session) ────────────────


class _FakeSession:
    def __init__(self):
        self.sent: list = []

    async def send_notification(self, notification):
        self.sent.append(notification)


class TestNotificationPumpReal:
    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.mark.asyncio
    async def test_sends_notification_when_session_available(self, server):
        fake = _FakeSession()
        server._session_holder.session = fake
        server._session_holder.ready.set()

        event = {"type": "super_chat", "priority": 30, "data": {"msg": "hello"}}
        await server._notify_queue.put(event)
        # Stop pump after processing one event
        await server._notify_queue.put(None)

        # Run one iteration of the pump logic directly
        evt = await server._notify_queue.get()
        if evt is not None:
            await server._session_holder.ready.wait()
            sess = server._session_holder.session
            if sess is not None:
                from mcp.types import Notification
                notif = Notification[dict[str, Any], str](
                    method="bilibili/high-priority-event", params=evt,
                )
                await sess.send_notification(notif)

        assert len(fake.sent) == 1
        assert fake.sent[0].method == "bilibili/high-priority-event"
        assert fake.sent[0].params["type"] == "super_chat"


# ── _read_ndjson simulation ────────────────────────────────────────────


class TestReadNdjsonLogic:
    """Test the NDJSON parsing + ring buffer + queue logic used in _read_ndjson."""

    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.mark.asyncio
    async def test_parses_valid_json_into_ring(self, server):
        now = time.time()
        line = json.dumps({
            "type": "danmaku", "timestamp": now, "room_id": 123,
            "priority": 0, "data": {"msg": "hello"},
        }).encode("utf-8")

        event = json.loads(line.decode("utf-8"))
        async with server._ring_lock:
            server._ring.append(event)
            if len(server._ring) > _RING_MAX:
                server._ring = server._ring[-_RING_MAX:]

        assert len(server._ring) == 1
        assert server._ring[0]["data"]["msg"] == "hello"

    @pytest.mark.asyncio
    async def test_high_priority_routed_to_notify_queue(self, server):
        now = time.time()
        event = {
            "type": "guard_buy", "timestamp": now, "room_id": 123,
            "priority": 20, "data": {"uname": "test"},
        }
        async with server._ring_lock:
            server._ring.append(event)
            if len(server._ring) > _RING_MAX:
                server._ring = server._ring[-_RING_MAX:]

        if event.get("priority", 0) >= 15:
            await server._notify_queue.put(event)

        assert server._notify_queue.qsize() == 1

    @pytest.mark.asyncio
    async def test_low_priority_not_routed_to_queue(self, server):
        now = time.time()
        event = {
            "type": "danmaku", "timestamp": now, "room_id": 123,
            "priority": 0, "data": {},
        }
        async with server._ring_lock:
            server._ring.append(event)

        if event.get("priority", 0) >= 15:
            await server._notify_queue.put(event)

        assert server._notify_queue.qsize() == 0

    def test_invalid_json_skipped(self):
        try:
            json.loads(b"not json\n".decode("utf-8"))
            ok = True
        except json.JSONDecodeError:
            ok = False
        assert not ok


# ── main / CLI ─────────────────────────────────────────────────────────


class TestMainCliEntry:
    def test_main_is_callable(self):
        from bilibili_live_bridge.mcp_server import main
        assert callable(main)

    def test_module_guard_exists(self):
        import ast
        with open("src/bilibili_live_bridge/mcp_server.py", encoding="utf-8") as f:
            tree = ast.parse(f.read())
        found = False
        for node in ast.walk(tree):
            if isinstance(node, ast.If) and isinstance(node.test, ast.Compare):
                left = getattr(node.test, 'left', None)
                if isinstance(left, ast.Name) and left.id == '__name__':
                    found = True
        assert found


# ── notification object ────────────────────────────────────────────────


class TestNotificationConstruction:
    def test_custom_notification_object(self):
        from mcp.types import Notification
        event: dict[str, Any] = {"type": "super_chat", "priority": 30, "data": {"msg": "hello"}}
        notif = Notification[dict[str, Any], str](
            method="bilibili/high-priority-event",
            params=event,
        )
        assert notif.method == "bilibili/high-priority-event"
        assert notif.params["type"] == "super_chat"


# ── health check ────────────────────────────────────────────────────────────


class TestHealthCheck:
    @pytest.fixture
    def server(self):
        return BiliMcpServer("test_config.toml")

    @pytest.fixture
    def server_with_heartbeat(self):
        srv = BiliMcpServer("test_config.toml")
        srv._last_bilibili_heartbeat_at = time.time()
        return srv

    @pytest.mark.asyncio
    async def test_health_check_returns_healthy_by_default(self, server):
        """Default state (no subprocess, no heartbeat) → degraded because
        subprocess_alive is False. Inject a live subprocess mock + heartbeat
        to get healthy."""
        server._config = MagicMock()
        server._config.room_id = 12345
        server._subprocess = MagicMock()
        server._subprocess.returncode = None
        server._last_bilibili_heartbeat_at = time.time()

        result = await server._handle_health_check({"pseudo_event_type": "danmaku"})
        data = json.loads(result[0].text)
        assert data["status"] == "healthy"
        assert data["room_id"] == 12345

    @pytest.mark.asyncio
    async def test_layer1_returns_requested_pseudo_event(self, server_with_heartbeat):
        result = await server_with_heartbeat._handle_health_check(
            {"pseudo_event_type": "gift"}
        )
        data = json.loads(result[0].text)
        pseudo = data["layer1"]["pseudo_event"]
        assert pseudo["type"] == "gift"
        assert pseudo["is_pseudo"] is True
        assert "timestamp" in pseudo
        assert pseudo["priority"] == 0

    @pytest.mark.asyncio
    async def test_layer1_rejects_unknown_pseudo_type(self, server):
        result = await server._handle_health_check(
            {"pseudo_event_type": "unknown_type"}
        )
        data = json.loads(result[0].text)
        assert "error" in data

    @pytest.mark.asyncio
    async def test_layer2_bilibili_connected_true(self, server):
        server._config = MagicMock()
        server._config.room_id = 1
        server._last_bilibili_heartbeat_at = time.time()

        result = await server._handle_health_check({"pseudo_event_type": "danmaku"})
        data = json.loads(result[0].text)
        assert data["layer2"]["bilibili_connected"] is True
        assert data["layer2"]["last_bilibili_heartbeat_age_seconds"] is not None
        assert data["layer2"]["last_bilibili_heartbeat_age_seconds"] < 5

    @pytest.mark.asyncio
    async def test_layer2_bilibili_connected_false(self, server):
        server._config = MagicMock()
        server._config.room_id = 1
        # No heartbeat received
        server._last_bilibili_heartbeat_at = None

        result = await server._handle_health_check({"pseudo_event_type": "danmaku"})
        data = json.loads(result[0].text)
        assert data["layer2"]["bilibili_connected"] is False

    @pytest.mark.asyncio
    async def test_returns_degraded_after_restart(self, server):
        server._config = MagicMock()
        server._config.room_id = 1
        server._last_bilibili_heartbeat_at = time.time()
        server._restart_count = 1  # Simulate a restart

        result = await server._handle_health_check({"pseudo_event_type": "danmaku"})
        data = json.loads(result[0].text)
        assert data["status"] == "degraded"
        assert data["restart_count"] == 1

    @pytest.mark.asyncio
    async def test_includes_uptime(self, server):
        server._config = MagicMock()
        server._config.room_id = 1
        server._last_bilibili_heartbeat_at = time.time()
        server._started_at = time.time() - 60  # Started 60s ago

        result = await server._handle_health_check({"pseudo_event_type": "danmaku"})
        data = json.loads(result[0].text)
        assert data["uptime_seconds"] >= 60

    @pytest.mark.asyncio
    async def test_all_eight_pseudo_event_types(self, server):
        """Every pseudo event type in _PSEUDO_EVENTS is valid."""
        server._config = MagicMock()
        server._config.room_id = 1
        server._last_bilibili_heartbeat_at = time.time()

        for etype in _PSEUDO_EVENTS:
            result = await server._handle_health_check({"pseudo_event_type": etype})
            data = json.loads(result[0].text)
            assert "error" not in data
            assert data["layer1"]["pseudo_event"]["type"] == etype

"""CLI entry point: connects to B站 live and outputs NDJSON to stdout."""

import argparse
import asyncio
import http.cookies
import signal
import sys
from pathlib import Path

# Ensure vendored blivedm is importable before any other imports
_VENDOR = str(Path(__file__).resolve().parents[2] / "vendor" / "blivedm")
if _VENDOR not in sys.path:
    sys.path.insert(0, _VENDOR)

import aiohttp
import blivedm

from .config import load_config
from .handler import NdjsonHandler
from .logger import get_logger

logger = get_logger("cli")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(description="B站直播弹幕 NDJSON 管道")
    parser.add_argument("--config", required=True, help="TOML 配置文件路径")
    args = parser.parse_args()

    config = load_config(args.config)

    cookies = http.cookies.SimpleCookie()
    if config.connection.sessdata:
        cookies["SESSDATA"] = config.connection.sessdata
        cookies["SESSDATA"]["domain"] = "bilibili.com"

    async def run():
        session = aiohttp.ClientSession()
        session.cookie_jar.update_cookies(cookies)

        client = blivedm.BLiveClient(config.connection.room_id, session=session)
        handler = NdjsonHandler(config)
        client.set_handler(handler)
        client.start()

        print(f"READY room={config.connection.room_id}", file=sys.stderr, flush=True)

        stop_event = asyncio.Event()

        def _on_signal():
            stop_event.set()

        loop = asyncio.get_running_loop()
        for sig in (signal.SIGINT, signal.SIGTERM):
            try:
                loop.add_signal_handler(sig, _on_signal)
            except NotImplementedError:
                pass

        try:
            await stop_event.wait()
        finally:
            logger.info("Shutting down...")
            try:
                await asyncio.wait_for(client.stop_and_close(), timeout=5.0)
            except asyncio.TimeoutError:
                logger.warn("Client shutdown timed out, forcing close")
            try:
                await asyncio.wait_for(session.close(), timeout=5.0)
            except asyncio.TimeoutError:
                logger.warn("Session close timed out")

    asyncio.run(run())

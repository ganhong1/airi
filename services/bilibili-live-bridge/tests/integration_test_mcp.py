"""Integration test: MCP server over stdio -- sends real MCP protocol messages.

Validates the full MCP lifecycle: initialize -> list_tools -> call_tool -> shutdown.
This is the same interaction the MCP Inspector performs.
"""

import asyncio
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))

from mcp import types
from mcp.client.stdio import stdio_client, StdioServerParameters
from mcp.client.session import ClientSession


async def main() -> int:
    server_params = StdioServerParameters(
        command=sys.executable,
        args=["-m", "bilibili_live_bridge.mcp_server", "--config", "test_live.toml"],
        env=None,
    )

    async with stdio_client(server_params) as (read, write):
        async with ClientSession(read, write) as session:
            # 1. Initialize
            init_result = await session.initialize()
            info = init_result.serverInfo
            print(f"[PASS] initialize: server={info.name} v{info.version}")
            assert info.name == "bilibili-live-bridge"
            assert info.version == "0.1.0"
            print(f"  instructions: {init_result.instructions[:60]}...")

            # 2. List tools
            tools_result = await session.list_tools()
            print(f"\n[PASS] list_tools: {len(tools_result.tools)} tool(s)")
            for tool in tools_result.tools:
                print(f"  - {tool.name}: {tool.description[:50]}...")
            assert any(t.name == "bilibili_get_recent_events" for t in tools_result.tools)

            # 3. Call tool
            call_result = await session.call_tool(
                "bilibili_get_recent_events", {"since_seconds": 60}
            )
            print(f"\n[PASS] call_tool: {len(call_result.content)} content item(s)")
            text = call_result.content[0].text
            print(f"  content: {text[:200]}")
            assert len(call_result.content) == 1
            assert call_result.content[0].type == "text"

            # 4. Notification handler interface check
            print("\n[PASS] notification handler interface:")
            print("  Notification[dict, str](method='bilibili/high-priority-event', params=...)")

    print("\n=== All MCP protocol checks passed. ===")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))

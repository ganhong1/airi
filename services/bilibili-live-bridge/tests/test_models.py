"""Tests for BridgeEvent model."""

import json
import time

from bilibili_live_bridge.models import BridgeEvent


class TestBridgeEvent:
    def test_create_basic_event(self):
        now = time.time()
        evt = BridgeEvent.create("danmaku", 12345, 0, uid=100, uname="test", msg="hello")
        assert evt.type == "danmaku"
        assert evt.room_id == 12345
        assert evt.priority == 0
        assert evt.data == {"uid": 100, "uname": "test", "msg": "hello"}
        assert evt.timestamp >= now

    def test_to_json_output_format(self):
        evt = BridgeEvent.create("gift", 999, 5, gift_name="花", num=1, uid=42)
        result = evt.to_json()
        # Must be a single line (NDJSON)
        assert "\n" not in result
        parsed = json.loads(result)
        assert parsed["type"] == "gift"
        assert parsed["room_id"] == 999
        assert parsed["priority"] == 5
        assert parsed["data"]["gift_name"] == "花"

    def test_chinese_characters_not_escaped(self):
        evt = BridgeEvent.create("danmaku", 1, 0, uid=1, uname="用户A", msg="你好世界")
        result = evt.to_json()
        assert "用户A" in result
        assert "你好世界" in result
        assert "\\u" not in result

    def test_different_priorities(self):
        evt_low = BridgeEvent.create("danmaku", 1, 0, msg="x")
        evt_mid = BridgeEvent.create("entry_effect", 1, 5, uid=1)
        evt_high = BridgeEvent.create("super_chat", 1, 30, uid=1, message="sc")
        assert evt_low.priority == 0
        assert evt_mid.priority == 5
        assert evt_high.priority == 30

    def test_super_chat_fields(self):
        evt = BridgeEvent.create(
            "super_chat", 1, 30,
            uid=123, uname="土豪", price=30, message="加油",
            sc_id=999, start_time=1000, end_time=2000,
        )
        assert evt.data["sc_id"] == 999
        assert evt.data["price"] == 30
        assert evt.data["message"] == "加油"

    def test_guard_buy_fields(self):
        evt = BridgeEvent.create(
            "guard_buy", 1, 20,
            uid=456, uname="粉丝A", guard_level=3,
            num=1, price=198000, unit="月",
            toast_msg="<%粉丝A%> 在主播XXX的直播间开通了舰长",
        )
        assert evt.data["guard_level"] == 3
        assert evt.data["num"] == 1
        assert evt.data["unit"] == "月"

    def test_entry_effect_normal_user(self):
        evt = BridgeEvent.create(
            "entry_effect", 1, 5,
            uid=789, uname="路人甲", guard_level=0,
        )
        assert evt.priority == 5
        assert evt.data["guard_level"] == 0

    def test_entry_effect_guard(self):
        evt = BridgeEvent.create(
            "entry_effect", 1, 15,
            uid=999, uname="舰长大人", guard_level=3,
        )
        assert evt.priority == 15
        assert evt.data["guard_level"] == 3

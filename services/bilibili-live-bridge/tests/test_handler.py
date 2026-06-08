"""Tests for NdjsonHandler event handling and NDJSON output."""

import io
import json
import sys
from contextlib import contextmanager
from unittest.mock import MagicMock

import pytest

# Setup vendored path before importing blivedm
from pathlib import Path
_VENDOR = str(Path(__file__).resolve().parents[1] / "vendor" / "blivedm")
if _VENDOR not in sys.path:
    sys.path.insert(0, _VENDOR)

import blivedm
import blivedm.models.web as web_models

from bilibili_live_bridge.config import (
    AppConfig,
    ConnectionConfig,
    FilterConfig,
    MessagesConfig,
    PushConfig,
)
from bilibili_live_bridge.handler import NdjsonHandler


@pytest.fixture
def mock_client():
    class MockClient:
        room_id = 3044248
    return MockClient()


@pytest.fixture
def default_config():
    return AppConfig(
        connection=ConnectionConfig(room_id=3044248),
        push=PushConfig(
            danmaku_sample_rate=1.0,
            gift_sample_rate=1.0,
            gift_immediate_threshold=0,
            entry_effect_sample_rate=1.0,
            interact_default_rate=1.0,
        ),
        messages=MessagesConfig(),
        filter=FilterConfig(),
    )


@contextmanager
def capture_stdout():
    old = sys.stdout
    buf = io.StringIO()
    sys.stdout = buf
    try:
        yield buf
    finally:
        sys.stdout = old


def parse_events(buf: io.StringIO):
    events = []
    for line in buf.getvalue().strip().split("\n"):
        if line.strip():
            events.append(json.loads(line))
    return events


# ── DANMU_MSG ────────────────────────────────────────────────────────

class TestDanmaku:
    def test_basic_danmaku(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        msg = web_models.DanmakuMessage()
        msg.uid = 123
        msg.uname = "测试用户"
        msg.msg = "哈哈哈"
        msg.privilege_type = 0

        with capture_stdout() as buf:
            handler._on_danmaku(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1
        e = events[0]
        assert e["type"] == "danmaku"
        assert e["priority"] == 0
        assert e["data"]["uid"] == 123
        assert e["data"]["uname"] == "测试用户"
        assert e["data"]["msg"] == "哈哈哈"

    def test_danmaku_disabled_by_messages_config(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(danmaku=False),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.DanmakuMessage()
        msg.msg = "test"

        with capture_stdout() as buf:
            handler._on_danmaku(mock_client, msg)

        assert buf.getvalue().strip() == ""

    def test_danmaku_excluded_user(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            filter=FilterConfig(exclude_user_ids=[999]),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.DanmakuMessage()
        msg.uid = 999
        msg.msg = "blocked"

        with capture_stdout() as buf:
            handler._on_danmaku(mock_client, msg)

        assert buf.getvalue().strip() == ""

    def test_danmaku_zero_sample_rate(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            push=PushConfig(danmaku_sample_rate=0.0),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.DanmakuMessage()
        msg.msg = "should not appear"

        with capture_stdout() as buf:
            # Run many times to verify 0.0 means never
            for _ in range(100):
                handler._on_danmaku(mock_client, msg)

        assert buf.getvalue().strip() == ""


# ── SEND_GIFT ────────────────────────────────────────────────────────

class TestGift:
    def test_basic_gift(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        msg = web_models.GiftMessage()
        msg.uid = 456
        msg.uname = "送礼人"
        msg.gift_name = "小电视飞船"
        msg.num = 1
        msg.price = 124500
        msg.total_coin = 124500
        msg.coin_type = "gold"

        with capture_stdout() as buf:
            handler._on_gift(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "gift"
        assert events[0]["data"]["gift_name"] == "小电视飞船"
        assert events[0]["data"]["total_coin"] == 124500

    def test_gift_below_threshold_not_sampled(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            push=PushConfig(gift_immediate_threshold=10000, gift_sample_rate=0.0),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.GiftMessage()
        msg.total_coin = 100  # well below threshold
        msg.uid = 1

        with capture_stdout() as buf:
            for _ in range(50):
                handler._on_gift(mock_client, msg)

        assert buf.getvalue().strip() == ""

    def test_gift_above_threshold_always_sent(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            push=PushConfig(gift_immediate_threshold=10000, gift_sample_rate=0.0),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.GiftMessage()
        msg.total_coin = 50000  # above threshold
        msg.uid = 1

        with capture_stdout() as buf:
            handler._on_gift(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1


# ── ENTRY_EFFECT ─────────────────────────────────────────────────────

class TestEntryEffect:
    def test_normal_user_priority_5(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        # Simulate the raw command from B站 WebSocket
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {
                "uid": 123,
                "privilege_type": 0,
                "identities": 1,
                "copy_writing": "<%路人%> 来了",
                "uinfo": {
                    "base": {"name": "路人"},
                    "guard": {"level": 0},
                },
            },
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "entry_effect"
        assert events[0]["priority"] == 5
        assert events[0]["data"]["guard_level"] == 0

    def test_guard_user_priority_15(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {
                "uid": 999,
                "uinfo": {
                    "base": {"name": "舰长大人"},
                    "guard": {"level": 3},
                },
            },
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "entry_effect"
        assert events[0]["priority"] == 15
        assert events[0]["data"]["guard_level"] == 3
        assert events[0]["data"]["uname"] == "舰长大人"

    def test_governor_guard_level_1(self, mock_client, default_config):
        """总督 guard_level=1 → priority 15"""
        handler = NdjsonHandler(default_config)
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {
                "uid": 1,
                "uinfo": {
                    "base": {"name": "总督"},
                    "guard": {"level": 1},
                },
            },
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        events = parse_events(buf)
        assert events[0]["priority"] == 15
        assert events[0]["data"]["guard_level"] == 1

    def test_commander_guard_level_2(self, mock_client, default_config):
        """提督 guard_level=2 → priority 15"""
        handler = NdjsonHandler(default_config)
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {
                "uid": 1,
                "uinfo": {
                    "base": {"name": "提督"},
                    "guard": {"level": 2},
                },
            },
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        events = parse_events(buf)
        assert events[0]["priority"] == 15
        assert events[0]["data"]["guard_level"] == 2

    def test_entry_effect_disabled(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(entry_effect=False),
        )
        handler = NdjsonHandler(cfg)
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {"uid": 1, "uinfo": {"base": {"name": "x"}, "guard": {"level": 3}}},
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        assert buf.getvalue().strip() == ""

    def test_entry_effect_excluded_user(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            filter=FilterConfig(exclude_user_ids=[999]),
        )
        handler = NdjsonHandler(cfg)
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {"uid": 999, "uinfo": {"base": {"name": "x"}, "guard": {"level": 3}}},
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        assert buf.getvalue().strip() == ""

    def test_missing_uinfo_graceful_fallback(self, mock_client, default_config):
        """If uinfo is missing, should not crash."""
        handler = NdjsonHandler(default_config)
        command = {
            "cmd": "ENTRY_EFFECT",
            "data": {"uid": 1},
        }
        with capture_stdout() as buf:
            handler.handle(mock_client, command)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["data"]["uname"] == ""
        assert events[0]["data"]["guard_level"] == 0


# ── GUARD_BUY / USER_TOAST_MSG_V2 ────────────────────────────────────

class TestGuardBuy:
    def test_guard_buy_skipped(self, mock_client, default_config):
        """GUARD_BUY is dedup'd in favor of USER_TOAST_MSG_V2."""
        handler = NdjsonHandler(default_config)
        msg = web_models.GuardBuyMessage()
        msg.uid = 1
        msg.username = "test"

        with capture_stdout() as buf:
            handler._on_buy_guard(mock_client, msg)

        assert buf.getvalue().strip() == ""

    def test_user_toast_v2_basic(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        msg = web_models.UserToastV2Message()
        msg.uid = 100
        msg.username = "上舰用户"
        msg.guard_level = 3
        msg.num = 1
        msg.price = 198000
        msg.unit = "月"
        msg.toast_msg = "<%上舰用户%> 在主播XXX的直播间开通了舰长"
        msg.source = 0  # paid

        with capture_stdout() as buf:
            handler._on_user_toast_v2(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "guard_buy"
        assert events[0]["priority"] == 20
        assert events[0]["data"]["uname"] == "上舰用户"
        assert events[0]["data"]["guard_level"] == 3

    def test_user_toast_v2_source_2_skipped(self, mock_client, default_config):
        """source=2 is a gift/free message, should be skipped."""
        handler = NdjsonHandler(default_config)
        msg = web_models.UserToastV2Message()
        msg.uid = 100
        msg.source = 2

        with capture_stdout() as buf:
            handler._on_user_toast_v2(mock_client, msg)

        assert buf.getvalue().strip() == ""

    def test_guard_buy_disabled(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(guard_buy=False),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.UserToastV2Message()
        msg.uid = 1
        msg.source = 0

        with capture_stdout() as buf:
            handler._on_user_toast_v2(mock_client, msg)

        assert buf.getvalue().strip() == ""


# ── SUPER_CHAT ───────────────────────────────────────────────────────

class TestSuperChat:
    def test_super_chat(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        msg = web_models.SuperChatMessage()
        msg.uid = 789
        msg.uname = "土豪A"
        msg.price = 30
        msg.message = "主播加油！"
        msg.id = 555
        msg.start_time = 1000
        msg.end_time = 60000

        with capture_stdout() as buf:
            handler._on_super_chat(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "super_chat"
        assert events[0]["priority"] == 30
        assert events[0]["data"]["price"] == 30
        assert events[0]["data"]["sc_id"] == 555


# ── SUPER_CHAT_DELETE ────────────────────────────────────────────────

class TestSuperChatDelete:
    def test_super_chat_delete(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        msg = web_models.SuperChatDeleteMessage()
        msg.ids = [1, 2, 3]

        with capture_stdout() as buf:
            handler._on_super_chat_delete(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "super_chat_delete"
        assert events[0]["data"]["ids"] == [1, 2, 3]


# ── INTERACT_WORD_V2 ─────────────────────────────────────────────────

class TestDisabledAndEdgeCases:
    def test_gift_excluded_user(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            filter=FilterConfig(exclude_user_ids=[1]),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.GiftMessage()
        msg.uid = 1
        with capture_stdout() as buf:
            handler._on_gift(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_gift_disabled_by_messages(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(gift=False),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.GiftMessage()
        msg.uid = 1
        with capture_stdout() as buf:
            handler._on_gift(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_super_chat_disabled(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(super_chat=False),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.SuperChatMessage()
        with capture_stdout() as buf:
            handler._on_super_chat(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_super_chat_excluded_user(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            filter=FilterConfig(exclude_user_ids=[789]),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.SuperChatMessage()
        msg.uid = 789
        with capture_stdout() as buf:
            handler._on_super_chat(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_super_chat_delete_disabled(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(super_chat_delete=False),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.SuperChatDeleteMessage()
        with capture_stdout() as buf:
            handler._on_super_chat_delete(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_interact_disabled_by_messages(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(interact=False),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.InteractWordV2Message()
        msg.uid = 1
        with capture_stdout() as buf:
            handler._on_interact_word_v2(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_interact_excluded_user(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            filter=FilterConfig(exclude_user_ids=[111]),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.InteractWordV2Message()
        msg.uid = 111
        with capture_stdout() as buf:
            handler._on_interact_word_v2(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_heartbeat_enabled(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            messages=MessagesConfig(heartbeat=True),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.HeartbeatMessage()
        msg.popularity = 50000
        with capture_stdout() as buf:
            handler._on_heartbeat(mock_client, msg)
        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "heartbeat"
        assert events[0]["data"]["popularity"] == 50000

    def test_heartbeat_disabled_by_default(self, mock_client):
        cfg = AppConfig(connection=ConnectionConfig(room_id=1))
        handler = NdjsonHandler(cfg)
        msg = web_models.HeartbeatMessage()
        with capture_stdout() as buf:
            handler._on_heartbeat(mock_client, msg)
        assert buf.getvalue().strip() == ""

    def test_guard_buy_excluded_user(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            filter=FilterConfig(exclude_user_ids=[100]),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.UserToastV2Message()
        msg.uid = 100
        msg.source = 0
        with capture_stdout() as buf:
            handler._on_user_toast_v2(mock_client, msg)
        assert buf.getvalue().strip() == ""


class TestInteract:
    def test_interact_enter(self, mock_client, default_config):
        handler = NdjsonHandler(default_config)
        msg = web_models.InteractWordV2Message()
        msg.uid = 111
        msg.username = "新观众"
        msg.msg_type = 1

        with capture_stdout() as buf:
            handler._on_interact_word_v2(mock_client, msg)

        events = parse_events(buf)
        assert len(events) == 1
        assert events[0]["type"] == "interact"
        assert events[0]["data"]["msg_type"] == 1

    def test_interact_disabled_by_default_rate(self, mock_client):
        cfg = AppConfig(
            connection=ConnectionConfig(room_id=1),
            push=PushConfig(interact_default_rate=0.0),
        )
        handler = NdjsonHandler(cfg)
        msg = web_models.InteractWordV2Message()
        msg.uid = 1

        with capture_stdout() as buf:
            for _ in range(100):
                handler._on_interact_word_v2(mock_client, msg)

        assert buf.getvalue().strip() == ""

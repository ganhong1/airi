"""Tests for TOML configuration loading."""

import tempfile
from pathlib import Path

import pytest
from bilibili_live_bridge.config import (
    AppConfig,
    ConnectionConfig,
    FilterConfig,
    MessagesConfig,
    PushConfig,
    load_config,
)


def _write_toml(content: str) -> Path:
    f = tempfile.NamedTemporaryFile(
        mode="w", suffix=".toml", delete=False, encoding="utf-8"
    )
    f.write(content)
    f.close()
    return Path(f.name)


class TestLoadFullConfig:
    def test_all_fields_present(self):
        toml = """
[connection]
room_id = 12345
sessdata = "abc123"

[push]
danmaku_sample_rate = 0.5
gift_sample_rate = 0.3
gift_immediate_threshold = 5000
entry_effect_sample_rate = 0.1
interact_default_rate = 0.2

[messages]
danmaku = false
gift = true
guard_buy = true
super_chat = true
super_chat_delete = false
entry_effect = true
interact = false
heartbeat = true

[filter]
exclude_user_ids = [100, 200, 300]
"""
        path = _write_toml(toml)
        try:
            cfg = load_config(path)
            assert cfg.connection.room_id == 12345
            assert cfg.connection.sessdata == "abc123"
            assert cfg.push.danmaku_sample_rate == 0.5
            assert cfg.push.gift_sample_rate == 0.3
            assert cfg.push.gift_immediate_threshold == 5000
            assert cfg.push.entry_effect_sample_rate == 0.1
            assert cfg.push.interact_default_rate == 0.2
            assert cfg.messages.danmaku is False
            assert cfg.messages.heartbeat is True
            assert cfg.messages.super_chat_delete is False
            assert cfg.filter.exclude_user_ids == [100, 200, 300]
        finally:
            path.unlink()


class TestDefaultValues:
    def test_minimal_config_uses_defaults(self):
        toml = """
[connection]
room_id = 1
"""
        path = _write_toml(toml)
        try:
            cfg = load_config(path)
            assert cfg.connection.room_id == 1
            assert cfg.connection.sessdata == ""
            assert cfg.push.danmaku_sample_rate == 0.01
            assert cfg.push.gift_sample_rate == 0.01
            assert cfg.push.gift_immediate_threshold == 10000
            assert cfg.push.entry_effect_sample_rate == 0.0
            assert cfg.push.interact_default_rate == 0.0
            assert cfg.messages.danmaku is True
            assert cfg.messages.gift is True
            assert cfg.filter.exclude_user_ids == []
        finally:
            path.unlink()

    def test_empty_filter_defaults_to_empty_list(self):
        toml = """
[connection]
room_id = 1

[filter]
"""
        path = _write_toml(toml)
        try:
            cfg = load_config(path)
            assert cfg.filter.exclude_user_ids == []
        finally:
            path.unlink()


class TestFrozenConfig:
    def test_config_is_immutable(self):
        cfg = AppConfig(connection=ConnectionConfig(room_id=1))
        with pytest.raises(Exception):  # dataclass frozen → FrozenInstanceError or similar
            cfg.connection = ConnectionConfig(room_id=2)  # type: ignore[misc]

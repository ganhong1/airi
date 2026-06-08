"""TOML configuration loader."""

import tomllib
from dataclasses import dataclass, field
from pathlib import Path


@dataclass(frozen=True)
class ConnectionConfig:
    room_id: int
    sessdata: str = ""


@dataclass(frozen=True)
class PushConfig:
    danmaku_sample_rate: float = 0.01
    gift_sample_rate: float = 0.01
    gift_immediate_threshold: int = 10000
    entry_effect_sample_rate: float = 0.0
    interact_default_rate: float = 0.0


@dataclass(frozen=True)
class MessagesConfig:
    danmaku: bool = True
    gift: bool = True
    guard_buy: bool = True
    super_chat: bool = True
    super_chat_delete: bool = True
    entry_effect: bool = True
    interact: bool = True
    heartbeat: bool = False


@dataclass(frozen=True)
class FilterConfig:
    exclude_user_ids: list[int] = field(default_factory=list)


@dataclass(frozen=True)
class AppConfig:
    connection: ConnectionConfig
    push: PushConfig = field(default_factory=PushConfig)
    messages: MessagesConfig = field(default_factory=MessagesConfig)
    filter: FilterConfig = field(default_factory=FilterConfig)


def _validate(cfg: AppConfig) -> None:
    rates = {
        "danmaku_sample_rate": cfg.push.danmaku_sample_rate,
        "gift_sample_rate": cfg.push.gift_sample_rate,
        "entry_effect_sample_rate": cfg.push.entry_effect_sample_rate,
        "interact_default_rate": cfg.push.interact_default_rate,
    }
    for name, val in rates.items():
        if not (0.0 <= val <= 1.0):
            raise ValueError(f"push.{name} must be 0.0-1.0, got {val}")
    if cfg.push.gift_immediate_threshold < 0:
        raise ValueError(
            f"push.gift_immediate_threshold must be >= 0, got {cfg.push.gift_immediate_threshold}"
        )


def load_config(path: str | Path) -> AppConfig:
    try:
        with open(path, "rb") as f:
            data = tomllib.load(f)
    except FileNotFoundError:
        raise FileNotFoundError(f"config file not found: {path}")
    except Exception as e:
        raise ValueError(f"failed to read config file {path}: {e}")

    try:
        connection = ConnectionConfig(**data.get("connection", {}))
        push = PushConfig(**data.get("push", {}))
        messages = MessagesConfig(**data.get("messages", {}))
        filter_cfg = FilterConfig(**data.get("filter", {}))
    except TypeError as e:
        raise ValueError(f"invalid config in {path}: {e}") from e

    cfg = AppConfig(
        connection=connection,
        push=push,
        messages=messages,
        filter=filter_cfg,
    )
    _validate(cfg)
    return cfg

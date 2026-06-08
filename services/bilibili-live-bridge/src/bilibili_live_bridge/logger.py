"""Three-environment logger: dev (stderr pretty), test (memory buffer), prod (stderr warn+)."""

import collections
import dataclasses
import os
import sys
import threading
from typing import Deque, Dict, List


def _detect_env() -> str:
    env = os.environ.get("BILI_ENV", "")
    if env:
        return env
    if os.environ.get("PYTEST_RUNNING") == "1":
        return "test"
    if "pytest" in sys.modules:
        return "test"
    return "development"


_ENV = _detect_env()

# ── ring buffer (test env) ──────────────────────────────────────────

_buffer: Deque[Dict] = collections.deque(maxlen=1000)
_lock = threading.Lock()


def get_log_buffer() -> List[Dict]:
    with _lock:
        return list(_buffer)


def clear_log_buffer() -> None:
    with _lock:
        _buffer.clear()


# ── formatters ──────────────────────────────────────────────────────


@dataclasses.dataclass
class LogEntry:
    level: str
    name: str
    message: str


def _fmt_dev(entry: LogEntry) -> str:
    colors = {"debug": "\033[36m", "info": "\033[32m", "warn": "\033[33m", "error": "\033[31m"}
    reset = "\033[0m"
    c = colors.get(entry.level, "")
    return f"{c}[{entry.level.upper()}]{reset} [{entry.name}] {entry.message}"


def _fmt_prod(entry: LogEntry) -> str:
    return f"[{entry.level.upper()}] [{entry.name}] {entry.message}"


# ── logger class ────────────────────────────────────────────────────


class Logger:
    def __init__(self, name: str):
        self._name = name

    def _log(self, level: str, template: str, **kwargs) -> None:
        try:
            msg = template.format(**kwargs) if kwargs else template
        except (KeyError, ValueError):
            msg = template  # fallback: don't crash on bad format

        entry = LogEntry(level=level, name=self._name, message=msg)

        if _ENV == "test":
            if level == "debug":
                return
            with _lock:
                _buffer.append({"level": level, "name": self._name, "message": msg})
            return

        if _ENV == "production":
            if level in ("debug", "info"):
                return
            print(_fmt_prod(entry), file=sys.stderr, flush=True)
            return

        # development
        print(_fmt_dev(entry), file=sys.stderr, flush=True)

    def debug(self, template: str, **kwargs) -> None:
        self._log("debug", template, **kwargs)

    def info(self, template: str, **kwargs) -> None:
        self._log("info", template, **kwargs)

    def warn(self, template: str, **kwargs) -> None:
        self._log("warn", template, **kwargs)

    def error(self, template: str, **kwargs) -> None:
        self._log("error", template, **kwargs)


# ── singleton registry ──────────────────────────────────────────────

_loggers: Dict[str, Logger] = {}
_loggers_lock = threading.Lock()


def get_logger(name: str) -> Logger:
    with _loggers_lock:
        if name not in _loggers:
            _loggers[name] = Logger(name)
        return _loggers[name]

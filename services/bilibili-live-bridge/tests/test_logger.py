"""Tests for three-environment logger module."""

import pytest
from bilibili_live_bridge.logger import (
    clear_log_buffer,
    get_log_buffer,
    get_logger,
)


@pytest.fixture(autouse=True)
def _clear_buffer():
    clear_log_buffer()
    yield
    clear_log_buffer()


class TestTestEnvironment:
    """In test env: debug silent, info/warn/error → buffer."""

    def test_info_writes_to_buffer(self):
        logger = get_logger("test_module")
        logger.info("module loaded: {count} items", count=5)
        buffer = get_log_buffer()
        assert len(buffer) == 1
        entry = buffer[0]
        assert entry["level"] == "info"
        assert entry["name"] == "test_module"
        assert "module loaded: 5 items" in entry["message"]

    def test_warn_writes_to_buffer(self):
        logger = get_logger("test_module")
        logger.warn("fallback to default: {path}", path="/tmp/x")
        buffer = get_log_buffer()
        assert len(buffer) == 1
        assert buffer[0]["level"] == "warn"

    def test_error_writes_to_buffer(self):
        logger = get_logger("test_module")
        logger.error("crash: {msg}", msg="boom")
        buffer = get_log_buffer()
        assert len(buffer) == 1
        assert buffer[0]["level"] == "error"

    def test_debug_is_silent_in_test_env(self):
        logger = get_logger("test_module")
        logger.debug("internal state: {state}", state={"x": 1})
        buffer = get_log_buffer()
        debug_entries = [e for e in buffer if e["level"] == "debug"]
        assert len(debug_entries) == 0

    def test_multiple_entries_ordered(self):
        logger = get_logger("m")
        logger.info("first")
        logger.warn("second")
        logger.error("third")
        buffer = get_log_buffer()
        assert [e["level"] for e in buffer] == ["info", "warn", "error"]

    def test_clear_log_buffer(self):
        logger = get_logger("m")
        logger.info("msg")
        assert len(get_log_buffer()) == 1
        clear_log_buffer()
        assert len(get_log_buffer()) == 0

    def test_buffer_max_capacity(self):
        for i in range(1500):
            get_logger("m").info(f"msg {i}")
        buffer = get_log_buffer()
        assert len(buffer) <= 1000
        # Oldest entries should be dropped
        assert "msg 0" not in buffer[0]["message"]


class TestDevEnvironment:
    @pytest.fixture(autouse=True)
    def _set_env(self):
        import bilibili_live_bridge.logger as log_mod
        original = log_mod._ENV
        log_mod._ENV = "development"
        yield
        log_mod._ENV = original

    def test_dev_outputs_debug_and_info(self, capsys):
        import bilibili_live_bridge.logger as log_mod
        logger = log_mod.get_logger("dev_test")
        logger.debug("state: {x}", x=1)
        logger.info("loaded")
        captured = capsys.readouterr()
        assert "[DEBUG]" in captured.err
        assert "[INFO]" in captured.err
        assert "state: 1" in captured.err

    def test_dev_outputs_warn_and_error(self, capsys):
        import bilibili_live_bridge.logger as log_mod
        logger = log_mod.get_logger("dev_test")
        logger.warn("fallback: {reason}", reason="timeout")
        logger.error("crash: {msg}", msg="boom")
        captured = capsys.readouterr()
        assert "[WARN]" in captured.err
        assert "[ERROR]" in captured.err


class TestProdEnvironment:
    @pytest.fixture(autouse=True)
    def _set_env(self):
        import bilibili_live_bridge.logger as log_mod
        original = log_mod._ENV
        log_mod._ENV = "production"
        yield
        log_mod._ENV = original

    def test_prod_silent_for_debug_and_info(self, capsys):
        import bilibili_live_bridge.logger as log_mod
        logger = log_mod.get_logger("prod_test")
        logger.debug("secret state")
        logger.info("loaded module")
        captured = capsys.readouterr()
        assert captured.err == ""

    def test_prod_outputs_warn_and_error(self, capsys):
        import bilibili_live_bridge.logger as log_mod
        logger = log_mod.get_logger("prod_test")
        logger.warn("degraded: {reason}", reason="cache miss")
        logger.error("fatal: {msg}", msg="disk full")
        captured = capsys.readouterr()
        assert "[WARN]" in captured.err
        assert "[ERROR]" in captured.err


class TestMultipleLoggers:
    def test_different_logger_names(self):
        a = get_logger("handler")
        b = get_logger("config")
        a.info("a msg")
        b.warn("b msg")
        buffer = get_log_buffer()
        names = {e["name"] for e in buffer}
        assert names == {"handler", "config"}

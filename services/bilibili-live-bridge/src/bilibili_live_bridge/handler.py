"""NdjsonHandler: converts B站 WebSocket events to NDJSON BridgeEvents."""

import random

from .config import AppConfig
from .logger import get_logger
from .models import BridgeEvent

# blivedm is vendored
import blivedm
import blivedm.models.web as web_models


class NdjsonHandler(blivedm.BaseHandler):
    def __init__(self, config: AppConfig):
        super().__init__()
        self._push = config.push
        self._msgs = config.messages
        self._filter = config.filter

    # ── ENTRY_EFFECT (custom, blivedm ignores this cmd) ──────────────

    def _on_entry_effect(self, client: blivedm.BLiveClient, command: dict):
        if not self._msgs.entry_effect:
            return
        data = command["data"]
        uid = data.get("uid", 0)
        if uid in self._filter.exclude_user_ids:
            return

        uinfo = data.get("uinfo", {})
        uname = uinfo.get("base", {}).get("name", "")
        guard_level = uinfo.get("guard", {}).get("level", 0)

        if guard_level >= 1:
            # 总督/提督/舰长 → 立刻推送
            self._emit(BridgeEvent.create(
                "entry_effect", client.room_id, 15,
                uid=uid,
                uname=uname,
                guard_level=guard_level,
            ))
        elif random.random() < self._push.entry_effect_sample_rate:
            self._emit(BridgeEvent.create(
                "entry_effect", client.room_id, 5,
                uid=uid,
                uname=uname,
                guard_level=0,
            ))


    # ── DANMU_MSG ────────────────────────────────────────────────────

    def _on_danmaku(self, client: blivedm.BLiveClient, message: web_models.DanmakuMessage):
        if not self._msgs.danmaku:
            return
        if message.uid in self._filter.exclude_user_ids:
            return
        if random.random() >= self._push.danmaku_sample_rate:
            return

        self._emit(BridgeEvent.create(
            "danmaku", client.room_id, 0,
            uid=message.uid,
            uname=message.uname,
            msg=message.msg,
            privilege_type=message.privilege_type,
        ))

    # ── SEND_GIFT ────────────────────────────────────────────────────

    def _on_gift(self, client: blivedm.BLiveClient, message: web_models.GiftMessage):
        if not self._msgs.gift:
            return
        if message.uid in self._filter.exclude_user_ids:
            return

        total_coin = message.total_coin
        if total_coin >= self._push.gift_immediate_threshold:
            pass  # 立刻推送
        elif random.random() >= self._push.gift_sample_rate:
            return

        self._emit(BridgeEvent.create(
            "gift", client.room_id, 5,
            uid=message.uid,
            uname=message.uname,
            gift_name=message.gift_name,
            num=message.num,
            price=message.price,
            total_coin=message.total_coin,
            coin_type=message.coin_type,
        ))

    # ── GUARD_BUY / USER_TOAST_MSG_V2 ────────────────────────────────

    def _on_buy_guard(self, client: blivedm.BLiveClient, message: web_models.GuardBuyMessage):
        # GUARD_BUY is superseded by USER_TOAST_MSG_V2, skip to avoid duplicate
        pass

    def _on_user_toast_v2(self, client: blivedm.BLiveClient, message: web_models.UserToastV2Message):
        if not self._msgs.guard_buy:
            return
        if message.source == 2:
            return  # 赠送消息，跳过
        if message.uid in self._filter.exclude_user_ids:
            return

        self._emit(BridgeEvent.create(
            "guard_buy", client.room_id, 20,
            uid=message.uid,
            uname=message.username,
            guard_level=message.guard_level,
            num=message.num,
            price=message.price,
            unit=message.unit,
            toast_msg=message.toast_msg,
        ))

    # ── SUPER_CHAT ───────────────────────────────────────────────────

    def _on_super_chat(self, client: blivedm.BLiveClient, message: web_models.SuperChatMessage):
        if not self._msgs.super_chat:
            return
        if message.uid in self._filter.exclude_user_ids:
            return

        self._emit(BridgeEvent.create(
            "super_chat", client.room_id, 30,
            uid=message.uid,
            uname=message.uname,
            price=message.price,
            message=message.message,
            sc_id=message.id,
            start_time=message.start_time,
            end_time=message.end_time,
        ))

    # ── SUPER_CHAT_DELETE ────────────────────────────────────────────

    def _on_super_chat_delete(self, client: blivedm.BLiveClient, message: web_models.SuperChatDeleteMessage):
        if not self._msgs.super_chat_delete:
            return

        self._emit(BridgeEvent.create(
            "super_chat_delete", client.room_id, 0,
            ids=message.ids,
        ))

    # ── INTERACT_WORD_V2 ─────────────────────────────────────────────

    def _on_interact_word_v2(self, client: blivedm.BLiveClient, message: web_models.InteractWordV2Message):
        if not self._msgs.interact:
            return
        if message.uid in self._filter.exclude_user_ids:
            return
        if random.random() >= self._push.interact_default_rate:
            return

        self._emit(BridgeEvent.create(
            "interact", client.room_id, 5,
            uid=message.uid,
            uname=message.username,
            msg_type=message.msg_type,
        ))

    # ── heartbeat ────────────────────────────────────────────────────

    def _on_heartbeat(self, client: blivedm.BLiveClient, message: web_models.HeartbeatMessage):
        if not self._msgs.heartbeat:
            return
        self._emit(BridgeEvent.create(
            "heartbeat", client.room_id, 0,
            popularity=message.popularity,
        ))

    # ── dispatch table ──────────────────────────────────────────────

    _CMD_CALLBACK_DICT = blivedm.BaseHandler._CMD_CALLBACK_DICT.copy()
    _CMD_CALLBACK_DICT["ENTRY_EFFECT"] = _on_entry_effect  # type: ignore[assignment]

    # ── internal ─────────────────────────────────────────────────────

    _log = get_logger("handler")

    def _emit(self, event: BridgeEvent):
        try:
            print(event.to_json(), flush=True)
        except Exception as e:
            self._log.error("Failed to serialize event: {err}", err=e)

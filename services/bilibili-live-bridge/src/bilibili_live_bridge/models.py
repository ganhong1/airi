"""Bridge event dataclass and NDJSON serialization."""

import dataclasses
import json
import time
from typing import Any


@dataclasses.dataclass
class BridgeEvent:
    type: str
    timestamp: float
    room_id: int
    priority: int
    data: dict[str, Any]

    @classmethod
    def create(cls, type: str, room_id: int, priority: int, **data: Any) -> "BridgeEvent":
        return cls(
            type=type,
            timestamp=time.time(),
            room_id=room_id,
            priority=priority,
            data=data,
        )

    def to_json(self) -> str:
        return json.dumps(dataclasses.asdict(self), ensure_ascii=False, default=str)

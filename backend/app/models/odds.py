from datetime import datetime
from typing import Literal

from beanie import Document
from pydantic import Field


class Odds(Document):
    bookmaker: Literal["Betika", "SportPesa", "Odibets", "Mozzart Bet", "Betway", "1xBet"]
    event_name: str
    market: str
    selection: str
    price: float
    event_time: datetime
    league: str | None = None
    source_url: str | None = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "odds"

from datetime import datetime
from typing import Literal

from beanie import Document
from pydantic import Field


class BookmakerBalance(Document):
    bookmaker: Literal["Betika", "SportPesa", "Odibets", "Mozzart Bet", "Betway", "1xBet"]
    balance: float
    exposure: float = 0.0
    last_updated: datetime = Field(default_factory=datetime.utcnow)
    currency: str = "KES"

    class Settings:
        name = "bookmaker_balances"

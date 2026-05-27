from datetime import datetime

from beanie import Document
from pydantic import Field


class BankrollHistory(Document):
    total_bankroll: float
    profit: float
    revenue: float
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    notes: str | None = None

    class Settings:
        name = "bankroll_history"

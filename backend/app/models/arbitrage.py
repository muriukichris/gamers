from datetime import datetime
from typing import Literal, Mapping

from beanie import Document
from pydantic import Field


class ArbitrageOpportunity(Document):
    event_name: str
    league: str | None = None
    event_time: datetime
    market: str
    bookmakers: list[Literal["Betika", "SportPesa", "Odibets", "Mozzart Bet", "Betway", "1xBet"]]
    odds: list[float]
    implied_probability: float
    arbitrage_percentage: float
    guaranteed_profit: float
    roi: float
    net_profit: float
    stake_distribution: Mapping[str, float]
    is_live: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "arbitrage_opportunities"

from datetime import datetime
from typing import Mapping

from pydantic import BaseModel


class ArbitrageOpportunityRead(BaseModel):
    id: str
    event_name: str
    league: str | None
    event_time: datetime
    market: str
    bookmakers: list[str]
    odds: list[float]
    implied_probability: float
    arbitrage_percentage: float
    guaranteed_profit: float
    roi: float
    net_profit: float
    stake_distribution: Mapping[str, float]
    is_live: bool
    created_at: datetime

    class Config:
        orm_mode = True

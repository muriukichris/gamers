import asyncio
from datetime import datetime
from typing import List

from app.arbitrage.calculator import calculate_arbitrage
from app.bookmakers.odibets import OdibetsScraper
from app.models.arbitrage import ArbitrageOpportunity
from app.models.odds import Odds
from app.websocket.ws_manager import manager


class ScraperEngine:
    def __init__(self) -> None:
        self.scrapers = [OdibetsScraper()]

    async def run_once(self) -> None:
        tasks = [scraper.fetch_market() for scraper in self.scrapers]
        bookmaker_markets = await asyncio.gather(*tasks, return_exceptions=True)
        for market_set in bookmaker_markets:
            if isinstance(market_set, Exception):
                continue
            await self.process_market(market_set)

    async def process_market(self, market_data: List[dict]) -> None:
        for entry in market_data:
            if not isinstance(entry.get("price"), (int, float)):
                continue
            odds_doc = Odds(**entry, event_time=entry.get("event_time") or datetime.utcnow())
            await odds_doc.insert()
            await self.detect_arbitrage(entry)

    async def detect_arbitrage(self, entry: dict) -> None:
        event_name = entry["event_name"]
        odds = await Odds.find(Odds.event_name == event_name).to_list()
        if len(odds) < 2:
            return
        event_odds = {odds_doc.bookmaker: odds_doc.price for odds_doc in odds}
        is_arb, result = calculate_arbitrage(list(event_odds.values()))
        if not is_arb:
            return
        opportunity = ArbitrageOpportunity(
            event_name=event_name,
            league=entry.get("league"),
            event_time=entry.get("event_time") or datetime.utcnow(),
            market=entry.get("market", "Match Winner"),
            bookmakers=list(event_odds.keys()),
            odds=list(event_odds.values()),
            implied_probability=result["implied_probability"],
            arbitrage_percentage=result["arbitrage_percentage"],
            guaranteed_profit=result["guaranteed_profit"],
            roi=result["roi"],
            net_profit=result["net_profit"],
            stake_distribution=result["stake_distribution"],
            is_live=False,
        )
        await opportunity.insert()
        await manager.broadcast({"type": "arbitrage_opportunity", "payload": opportunity.dict()})

from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from app.core.config import settings
from app.models.user import User
from app.models.odds import Odds
from app.models.arbitrage import ArbitrageOpportunity
from app.models.bookmaker_balance import BookmakerBalance
from app.models.bankroll_history import BankrollHistory


async def init_db() -> None:
    client = AsyncIOMotorClient(settings.MONGO_URI)
    await init_beanie(database=client[settings.MONGO_DB], document_models=[
        User,
        Odds,
        ArbitrageOpportunity,
        BookmakerBalance,
        BankrollHistory,
    ])

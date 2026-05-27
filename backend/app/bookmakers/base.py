from abc import ABC, abstractmethod
from typing import Any


class BookmakerScraper(ABC):
    def __init__(self, proxy: str | None = None, user_agent: str | None = None) -> None:
        self.proxy = proxy
        self.user_agent = user_agent

    @abstractmethod
    async def fetch_market(self, event_id: str | None = None) -> list[dict[str, Any]]:
        raise NotImplementedError

    @abstractmethod
    async def parse_odds(self, page_content: str) -> list[dict[str, Any]]:
        raise NotImplementedError

import httpx
from bs4 import BeautifulSoup

from app.bookmakers.base import BookmakerScraper
from app.core.config import settings


class OdibetsScraper(BookmakerScraper):
    async def fetch_market(self, event_id: str | None = None) -> list[dict[str, any]]:
        url = "https://www.odibets.com/sports"
        headers = {"User-Agent": self.user_agent or "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
        async with httpx.AsyncClient(timeout=30.0, headers=headers, proxies=self._proxy_config()) as client:
            response = await client.get(url)
            response.raise_for_status()
            return self.parse_odds(response.text)

    def parse_odds(self, page_content: str) -> list[dict[str, any]]:
        soup = BeautifulSoup(page_content, "html.parser")
        rows = soup.select(".event-row")
        markets = []
        for row in rows[:15]:
            event_name = row.select_one(".event-name")
            odds = row.select(".odds .odd")
            if not event_name or len(odds) < 2:
                continue
            markets.append({
                "bookmaker": "Odibets",
                "event_name": event_name.text.strip(),
                "market": "Match Winner",
                "selection": "1X2",
                "price": float(odds[0].text.strip()),
                "event_time": None,
                "league": None,
                "source_url": "https://www.odibets.com/sports",
            })
        return markets

    def _proxy_config(self) -> dict[str, str] | None:
        if not self.proxy:
            return None
        return {"all://": self.proxy}

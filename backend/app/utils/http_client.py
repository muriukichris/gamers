import httpx
from typing import Any


async def fetch_html(url: str, headers: dict[str, str] | None = None, proxy: str | None = None) -> str:
    proxies = {"all://": proxy} if proxy else None
    async with httpx.AsyncClient(timeout=30.0, headers=headers, proxies=proxies) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.text

import httpx

from app.core.config import settings


async def send_telegram_alert(message: str) -> bool:
    if not settings.TELEGRAM_BOT_TOKEN or not settings.TELEGRAM_CHAT_ID:
        return False
    url = f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = {"chat_id": settings.TELEGRAM_CHAT_ID, "text": message}
    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.post(url, json=payload)
        return response.status_code == 200

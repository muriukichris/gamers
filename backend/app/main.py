from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from slowapi import Limiter
from slowapi.middleware import SlowAPIMiddleware

from app.api.routes import auth, opportunities
from app.core.config import settings
from app.core.database import init_db
from app.core.logging import configure_logging
from app.websocket.ws_manager import websocket_router
from app.tasks.celery_app import celery_app

app = FastAPI(
    title="Gamer - Real-Time Sports Arbitrage Scanner",
    version="0.1.0",
    description="Realtime Kenyan-accessible sports arbitrage scanner with bookmaker odds aggregation, alerts, and bankroll analytics.",
)

limiter = Limiter(key_func=lambda request: request.client.host)
app.state.limiter = limiter
app.add_middleware(SlowAPIMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)
app.add_middleware(GZipMiddleware, minimum_size=1000)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(opportunities.router, prefix="/api/opportunities", tags=["opportunities"])
app.include_router(websocket_router, prefix="/ws", tags=["websocket"])


@app.on_event("startup")
async def startup_event() -> None:
    configure_logging()
    await init_db()
    celery_app.conf.broker_url = settings.CELERY_BROKER_URL
    celery_app.conf.result_backend = settings.CELERY_RESULT_BACKEND


@app.get("/api/health", tags=["health"])
async def health() -> dict:
    return {"status": "ok", "service": "gamer-backend"}

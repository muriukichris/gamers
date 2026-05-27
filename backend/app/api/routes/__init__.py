from fastapi import APIRouter

from app.api.routes import auth, opportunities

router = APIRouter()
router.include_router(auth.router)
router.include_router(opportunities.router)

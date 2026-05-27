from typing import List

from fastapi import APIRouter, Query

from app.models.arbitrage import ArbitrageOpportunity
from app.schemas.arbitrage import ArbitrageOpportunityRead

router = APIRouter()


@router.get("/", response_model=List[ArbitrageOpportunityRead])
async def list_opportunities(
    limit: int = Query(50, ge=1, le=200),
    skip: int = Query(0, ge=0),
) -> List[ArbitrageOpportunityRead]:
    opportunities = await ArbitrageOpportunity.find_all().sort(-ArbitrageOpportunity.created_at).skip(skip).limit(limit).to_list()
    return [ArbitrageOpportunityRead.from_orm(opportunity) for opportunity in opportunities]

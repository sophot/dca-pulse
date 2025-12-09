"""
Portfolio management endpoints.
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List

from app.database.connection import get_db
from app.database.schemas.portfolio import Portfolio, PortfolioCreate, PortfolioUpdate
from app.database.schemas.investment import Investment, InvestmentCreate, InvestmentUpdate
from app.models.portfolio import Portfolio as PortfolioModel
from app.models.investment import Investment as InvestmentModel
from app.api.auth_deps import get_current_user
from app.models.user import User

router = APIRouter()


@router.get("/", response_model=List[Portfolio])
async def get_portfolios(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all portfolios for the current user."""
    result = await db.execute(
        select(PortfolioModel).where(PortfolioModel.user_id == current_user.id)
    )
    portfolios = result.scalars().all()
    return portfolios


@router.post("/", response_model=Portfolio)
async def create_portfolio(
    portfolio_data: PortfolioCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new portfolio for the current user."""
    db_portfolio = PortfolioModel(
        user_id=current_user.id,
        name=portfolio_data.name,
        description=portfolio_data.description,
    )
    db.add(db_portfolio)
    await db.commit()
    await db.refresh(db_portfolio)
    return db_portfolio


@router.get("/{portfolio_id}", response_model=Portfolio)
async def get_portfolio(
    portfolio_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific portfolio by ID."""
    result = await db.execute(
        select(PortfolioModel).where(
            PortfolioModel.id == portfolio_id,
            PortfolioModel.user_id == current_user.id
        )
    )
    portfolio = result.scalars().first()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio


@router.put("/{portfolio_id}", response_model=Portfolio)
async def update_portfolio(
    portfolio_id: int,
    portfolio_data: PortfolioUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update a portfolio."""
    result = await db.execute(
        select(PortfolioModel).where(
            PortfolioModel.id == portfolio_id,
            PortfolioModel.user_id == current_user.id
        )
    )
    portfolio = result.scalars().first()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    update_data = portfolio_data.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(portfolio, key, value)

    await db.commit()
    await db.refresh(portfolio)
    return portfolio


@router.delete("/{portfolio_id}")
async def delete_portfolio(
    portfolio_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a portfolio."""
    result = await db.execute(
        select(PortfolioModel).where(
            PortfolioModel.id == portfolio_id,
            PortfolioModel.user_id == current_user.id
        )
    )
    portfolio = result.scalars().first()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    await db.delete(portfolio)
    await db.commit()
    return {"message": "Portfolio deleted successfully"}


# Investment endpoints within portfolios

@router.post("/{portfolio_id}/investments", response_model=Investment)
async def create_investment(
    portfolio_id: int,
    investment_data: InvestmentCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new investment in a portfolio."""
    # Verify portfolio belongs to user
    result = await db.execute(
        select(PortfolioModel).where(
            PortfolioModel.id == portfolio_id,
            PortfolioModel.user_id == current_user.id
        )
    )
    portfolio = result.scalars().first()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    db_investment = InvestmentModel(
        portfolio_id=portfolio_id,
        **investment_data.dict()
    )
    db.add(db_investment)
    await db.commit()
    await db.refresh(db_investment)
    return db_investment


@router.get("/{portfolio_id}/investments", response_model=List[Investment])
async def get_portfolio_investments(
    portfolio_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all investments in a portfolio."""
    # Verify portfolio belongs to user
    result = await db.execute(
        select(PortfolioModel).where(
            PortfolioModel.id == portfolio_id,
            PortfolioModel.user_id == current_user.id
        )
    )
    portfolio = result.scalars().first()
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    result = await db.execute(
        select(InvestmentModel).where(InvestmentModel.portfolio_id == portfolio_id)
    )
    investments = result.scalars().all()
    return investments

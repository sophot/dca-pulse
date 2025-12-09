"""
Pydantic schemas for Investment model.
"""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import date


class InvestmentBase(BaseModel):
    """Base investment schema."""
    ticker: str = Field(..., description="Stock ticker symbol (e.g., AAPL, GOOGL)")
    initial_investment: float = Field(..., gt=0, description="Initial seed money amount")
    monthly_investment: float = Field(..., ge=0, description="Monthly contribution amount")
    investment_day: int = Field(..., ge=1, le=31, description="Day of month to invest (1-31)")
    start_date: date
    end_date: date


class InvestmentCreate(InvestmentBase):
    """Schema for creating an investment."""
    portfolio_id: int


class InvestmentUpdate(BaseModel):
    """Schema for updating an investment."""
    ticker: Optional[str] = None
    initial_investment: Optional[float] = Field(None, gt=0)
    monthly_investment: Optional[float] = Field(None, ge=0)
    investment_day: Optional[int] = Field(None, ge=1, le=31)
    start_date: Optional[date] = None
    end_date: Optional[date] = None


class Investment(InvestmentBase):
    """Schema for investment response."""
    id: int
    portfolio_id: int
    total_invested: Optional[float] = None
    current_value: Optional[float] = None
    total_return: Optional[float] = None
    total_return_percentage: Optional[float] = None

    class Config:
        from_attributes = True


class InvestmentCalculationRequest(BaseModel):
    """Schema for investment calculation request."""
    ticker: str = Field(..., description="Stock ticker symbol (e.g., AAPL, GOOGL)")
    initial_investment: float = Field(..., gt=0, description="Initial seed money amount")
    monthly_investment: float = Field(..., ge=0, description="Monthly contribution amount")
    investment_day: int = Field(..., ge=1, le=31, description="Day of month to invest (1-31)")
    start_date: date
    end_date: date


class InvestmentCalculationResponse(BaseModel):
    """Schema for investment calculation response."""
    ticker: str
    total_invested: float
    current_value: float
    total_return: float
    total_return_percentage: float
    monthly_data: list[dict]  # List of monthly investment data points

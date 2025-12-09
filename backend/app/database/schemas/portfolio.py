"""
Pydantic schemas for Portfolio model.
"""
from pydantic import BaseModel
from typing import Optional, List


class PortfolioBase(BaseModel):
    """Base portfolio schema."""
    name: str
    description: Optional[str] = None


class PortfolioCreate(PortfolioBase):
    """Schema for creating a portfolio."""
    pass


class PortfolioUpdate(BaseModel):
    """Schema for updating a portfolio."""
    name: Optional[str] = None
    description: Optional[str] = None


class Portfolio(PortfolioBase):
    """Schema for portfolio response."""
    id: int
    user_id: int
    investments: List["Investment"] = []

    class Config:
        from_attributes = True


# Import here to avoid circular imports
from .investment import Investment

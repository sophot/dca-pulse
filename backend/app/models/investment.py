"""
Investment model for individual investment calculations.
"""
from sqlalchemy import Column, String, Float, Date, Integer, ForeignKey
from sqlalchemy.orm import relationship

from app.database.models.base import Base


class Investment(Base):
    """Investment model."""

    portfolio_id = Column(Integer, ForeignKey("portfolio.id"), nullable=False)
    ticker = Column(String, nullable=False)
    initial_investment = Column(Float, nullable=False)  # Initial seed money
    monthly_investment = Column(Float, nullable=False)  # Monthly contribution
    investment_day = Column(Integer, nullable=False)  # Day of month to invest (1-31)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)

    # Calculated fields (can be computed on demand)
    total_invested = Column(Float, nullable=True)
    current_value = Column(Float, nullable=True)
    total_return = Column(Float, nullable=True)
    total_return_percentage = Column(Float, nullable=True)

    # Relationships
    portfolio = relationship("Portfolio", back_populates="investments")

    def __repr__(self) -> str:
        """String representation of the investment."""
        return f"<Investment(id={self.id}, ticker={self.ticker}, portfolio_id={self.portfolio_id})>"

"""
Portfolio model for investment portfolios.
"""
from sqlalchemy import Column, String, Text, Integer, ForeignKey
from sqlalchemy.orm import relationship

from app.database.models.base import Base


class Portfolio(Base):
    """Portfolio model."""

    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)

    # Relationships
    user = relationship("User", back_populates="portfolios")
    investments = relationship("Investment", back_populates="portfolio", cascade="all, delete-orphan")

    def __repr__(self) -> str:
        """String representation of the portfolio."""
        return f"<Portfolio(id={self.id}, name={self.name})>"

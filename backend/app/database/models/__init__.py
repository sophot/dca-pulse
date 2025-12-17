"""
Database models package.

Keep this module lightweight to avoid circular imports when models import Base.
"""
from .base import Base

__all__ = ["Base"]

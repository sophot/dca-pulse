"""
Main API router for version 1 endpoints.
"""
from fastapi import APIRouter

from app.api.v1.endpoints import (
    auth,
    calculator,
    portfolios,
    health,
)

api_router = APIRouter()

# Include endpoint routers
api_router.include_router(health, prefix="/health", tags=["health"])
api_router.include_router(auth, prefix="/auth", tags=["auth"])
api_router.include_router(calculator, prefix="/calculator", tags=["calculator"])
api_router.include_router(portfolios, prefix="/portfolios", tags=["portfolios"])

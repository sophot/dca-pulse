"""
Main API router for version 1 endpoints.
"""
from fastapi import APIRouter

from app.api.v1.endpoints.calculator import router as calculator_router
from app.api.v1.endpoints.health import router as health_router

api_router = APIRouter()

# Include endpoint routers
api_router.include_router(health_router, prefix="/health", tags=["health"])
api_router.include_router(calculator_router, prefix="/calculator", tags=["calculator"])

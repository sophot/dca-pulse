"""
Main FastAPI application entry point.
"""
import os, sys
from pathlib import Path

# Add the parent directory of app to Python path
app_dir = Path(__file__).parent
server_dir = app_dir.parent
if str(server_dir) not in sys.path:
    sys.path.insert(0, str(server_dir))

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import api_router
from app.config import settings
from app.database import create_tables

# Create FastAPI app
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Investment Calculator API with stock market data analysis",
    debug=settings.debug,
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_allow_origins.split(",") if settings.cors_allow_origins else [],
    allow_credentials=settings.cors_allow_credentials,
    allow_methods=settings.cors_allow_methods,
    allow_headers=settings.cors_allow_headers,
)

# Include API routers
app.include_router(api_router, prefix=settings.api_v1_prefix)

@app.on_event("startup")
async def startup_event():
    """Initialize database tables on startup."""
    if settings.enable_db:
        await create_tables()


if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug,
    )

"""
Application configuration settings.
"""
import secrets
from pathlib import Path
from typing import List, Optional

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(
        env_file=str(Path(__file__).parent.parent.parent / ".env"),
        case_sensitive=False,
        extra="ignore"  # Ignore extra fields in .env
    )

    # Application Configuration
    app_name: str = Field(default="Investor Calculator Backend", env="APP_NAME")
    app_version: str = Field(default="0.1.0", env="APP_VERSION")
    debug: bool = Field(default=True, env="DEBUG")

    @field_validator("debug", mode="before")
    @classmethod
    def validate_debug(cls, v):
        """Convert string values to boolean for debug field."""
        if isinstance(v, str):
            return v.lower() in ('true', '1', 'yes', 'on')
        return bool(v)

    secret_key: str = Field(default_factory=lambda: secrets.token_urlsafe(32), env="SECRET_KEY")

    # API Configuration
    api_v1_prefix: str = "/api"

    # Server Configuration
    host: str = Field(default="0.0.0.0", env="HOST")
    port: int = Field(default=8000, env="PORT")

    # Database Configuration
    database_url: str = Field(default="postgresql+psycopg2://admin:password@localhost:5432/investor_calculator", env="DATABASE_URL")
    enable_db: bool = Field(default=False, env="ENABLE_DB")

    # CORS Configuration
    cors_allow_origins: Optional[str] = Field(default="http://localhost:3000,http://localhost:3001", env="CORS_ALLOW_ORIGINS")
    cors_allow_credentials: bool = Field(default=True, env="CORS_ALLOW_CREDENTIALS")
    cors_allow_methods: List[str] = Field(default=["*"], env="CORS_ALLOW_METHODS")
    cors_allow_headers: List[str] = Field(default=["*"], env="CORS_ALLOW_HEADERS")

    # Google OAuth Configuration
    google_client_id: Optional[str] = Field(default=None, env="GOOGLE_CLIENT_ID")
    google_allowed_domain: Optional[str] = Field(default=None, env="GOOGLE_ALLOWED_DOMAIN")
    google_clock_skew_seconds: int = Field(default=60, env="GOOGLE_CLOCK_SKEW_SECONDS")

    # JWT Configuration
    jwt_secret_key: str = Field(default_factory=lambda: secrets.token_urlsafe(32), env="JWT_SECRET_KEY")
    jwt_algorithm: str = Field(default="HS256", env="JWT_ALGORITHM")
    jwt_expiration_hours: int = Field(default=24, env="JWT_EXPIRATION_HOURS")

    # yFinance Configuration
    yfinance_timeout: int = Field(default=30, env="YFINANCE_TIMEOUT")

    @field_validator("database_url", mode="before")
    @classmethod
    def build_database_url(cls, v):
        """Build database URL from individual components if not provided."""
        if v:
            return v
        return "postgresql+psycopg2://admin:password@localhost:5432/investor_calculator"


# Global settings instance
settings = Settings()

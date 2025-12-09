"""
Authentication endpoints.
"""
from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from google.auth.transport import requests
from google.oauth2 import id_token

from app.config import settings
from app.database.connection import get_db
from app.database.schemas.user import UserCreate
from app.services.auth_service import create_user, get_user_by_email
from app.api.auth_deps import create_access_token

router = APIRouter()


@router.post("/google-login")
async def google_login(token: str, db: AsyncSession = Depends(get_db)):
    """Login with Google OAuth token."""
    try:
        # Verify the token with Google
        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            settings.google_client_id
        )

        # Check if email domain is allowed (if configured)
        if settings.google_allowed_domain:
            email_domain = idinfo['email'].split('@')[-1]
            if email_domain != settings.google_allowed_domain:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Email domain not allowed"
                )

        # Create or get user
        user_data = UserCreate(
            email=idinfo['email'],
            name=idinfo['name'],
            google_id=idinfo['sub'],
            picture_url=idinfo.get('picture')
        )

        user = await create_user(db, user_data)

        # Create access token
        access_token_expires = timedelta(hours=settings.jwt_expiration_hours)
        access_token = create_access_token(
            data={"sub": user.google_id}, expires_delta=access_token_expires
        )

        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "name": user.name,
                "picture_url": user.picture_url
            }
        }

    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Google token"
        )


@router.post("/token")
async def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db)
):
    """OAuth2 compatible token login (placeholder for future use)."""
    # This is a placeholder - in a real implementation you might have
    # username/password login or other auth methods
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="Use Google OAuth login instead"
    )

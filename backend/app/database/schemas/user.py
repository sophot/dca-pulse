"""
Pydantic schemas for User model.
"""
from pydantic import BaseModel, EmailStr
from typing import Optional


class UserBase(BaseModel):
    """Base user schema."""
    email: EmailStr
    name: str
    picture_url: Optional[str] = None


class UserCreate(UserBase):
    """Schema for creating a user."""
    google_id: Optional[str] = None


class UserUpdate(BaseModel):
    """Schema for updating a user."""
    name: Optional[str] = None
    picture_url: Optional[str] = None


class User(UserBase):
    """Schema for user response."""
    id: int
    google_id: Optional[str] = None

    class Config:
        from_attributes = True

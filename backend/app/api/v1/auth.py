from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.config import settings
from app.core.security import decode_refresh_token
from app.schemas.user import UserCreate, UserRead, Token, RefreshRequest
from app.services.auth_service import (
    create_user,
    authenticate_user,
    create_token_pair,
    get_user_by_email,
)
from app.api.deps import get_current_user
from app.models.user import User
from app.core.errors import UnauthorizedError

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    """Register a new user account."""
    return create_user(db, user_in)


@router.post("/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    """Login with email/password and receive JWT access + refresh tokens."""
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return create_token_pair(user)


@router.post("/refresh", response_model=Token)
def refresh_token(body: RefreshRequest, db: Session = Depends(get_db)):
    """Exchange a valid refresh token for a new access/refresh pair."""
    subject = decode_refresh_token(body.refresh_token)
    if not subject:
        raise UnauthorizedError("Invalid or expired refresh token")
    user = get_user_by_email(db, subject)
    if not user or not user.is_active:
        raise UnauthorizedError("Invalid or expired refresh token")
    return create_token_pair(user)


@router.get("/me", response_model=UserRead)
def read_users_me(current_user: User = Depends(get_current_user)):
    """Return the currently authenticated user."""
    return current_user

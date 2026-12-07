from datetime import timedelta

from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import (
    get_password_hash,
    verify_password,
    create_access_token,
    create_refresh_token,
)
from app.core.config import settings
from app.core.errors import ConflictError, ValidationAppError
from app.utils.validators import is_strong_password


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, user_in: UserCreate) -> User:
    existing_user = get_user_by_email(db, user_in.email.lower().strip())
    if existing_user:
        raise ConflictError("Email already registered")

    if not is_strong_password(user_in.password):
        raise ValidationAppError(
            "Password must be at least 8 characters and contain letters and digits"
        )

    db_user = User(
        email=user_in.email.lower().strip(),
        hashed_password=get_password_hash(user_in.password),
        full_name=user_in.full_name,
        preferred_language_code=getattr(user_in, "preferred_language_code", None) or "de",
        daily_goal_minutes=getattr(user_in, "daily_goal_minutes", None) or 15,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def authenticate_user(db: Session, email: str, password: str) -> User | None:
    user = get_user_by_email(db, email.lower().strip())
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    if not user.is_active:
        return None
    return user


def create_token_for_user(user: User) -> str:
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return create_access_token(subject=user.email, expires_delta=access_token_expires)


def create_token_pair(user: User) -> dict:
    return {
        "access_token": create_token_for_user(user),
        "refresh_token": create_refresh_token(user.email),
        "token_type": "bearer",
        "expires_in": settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
    }

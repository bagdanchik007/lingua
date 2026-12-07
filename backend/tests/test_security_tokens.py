"""Unit tests for JWT helpers."""
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_access_token,
    decode_refresh_token,
    get_password_hash,
    verify_password,
)


def test_password_hash_roundtrip():
    hashed = get_password_hash("secret12")
    assert hashed != "secret12"
    assert verify_password("secret12", hashed) is True
    assert verify_password("wrongpass", hashed) is False


def test_access_token_roundtrip():
    token = create_access_token("user@example.com")
    assert decode_access_token(token) == "user@example.com"


def test_refresh_token_not_accepted_as_access():
    refresh = create_refresh_token("user@example.com")
    assert decode_access_token(refresh) is None
    assert decode_refresh_token(refresh) == "user@example.com"


def test_access_token_not_accepted_as_refresh():
    access = create_access_token("user@example.com")
    assert decode_refresh_token(access) is None

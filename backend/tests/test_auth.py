"""Integration tests for authentication endpoints."""


def test_register_and_login(client):
    res = client.post(
        "/api/v1/auth/register",
        json={
            "email": "learner@example.com",
            "password": "secret12",
            "full_name": "Test Learner",
        },
    )
    assert res.status_code == 201, res.text
    data = res.json()
    assert data["email"] == "learner@example.com"
    assert "id" in data
    assert "hashed_password" not in data

    login = client.post(
        "/api/v1/auth/login",
        data={"username": "learner@example.com", "password": "secret12"},
    )
    assert login.status_code == 200, login.text
    tokens = login.json()
    assert "access_token" in tokens
    assert tokens.get("token_type") == "bearer"
    assert tokens.get("refresh_token")


def test_register_duplicate_email(client):
    payload = {
        "email": "dup@example.com",
        "password": "secret12",
        "full_name": "Dup",
    }
    assert client.post("/api/v1/auth/register", json=payload).status_code == 201
    again = client.post("/api/v1/auth/register", json=payload)
    assert again.status_code == 409


def test_login_wrong_password(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "wrong@example.com", "password": "secret12"},
    )
    res = client.post(
        "/api/v1/auth/login",
        data={"username": "wrong@example.com", "password": "badpass99"},
    )
    assert res.status_code == 401


def test_me_requires_auth(client):
    res = client.get("/api/v1/auth/me")
    assert res.status_code in (401, 403)


def test_me_with_token(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "me@example.com", "password": "secret12", "full_name": "Me"},
    )
    login = client.post(
        "/api/v1/auth/login",
        data={"username": "me@example.com", "password": "secret12"},
    )
    token = login.json()["access_token"]
    me = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert me.status_code == 200
    assert me.json()["email"] == "me@example.com"


def test_refresh_token_flow(client):
    client.post(
        "/api/v1/auth/register",
        json={"email": "refresh@example.com", "password": "secret12"},
    )
    login = client.post(
        "/api/v1/auth/login",
        data={"username": "refresh@example.com", "password": "secret12"},
    )
    refresh = login.json()["refresh_token"]
    res = client.post("/api/v1/auth/refresh", json={"refresh_token": refresh})
    assert res.status_code == 200, res.text
    assert res.json().get("access_token")


def test_weak_password_rejected(client):
    res = client.post(
        "/api/v1/auth/register",
        json={"email": "weak@example.com", "password": "short"},
    )
    assert res.status_code in (422, 400)

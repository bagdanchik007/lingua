"""Smoke tests for operational endpoints."""


def test_root(client):
    res = client.get("/")
    assert res.status_code == 200
    body = res.json()
    assert "version" in body
    assert "docs" in body


def test_health(client):
    res = client.get("/health")
    assert res.status_code == 200
    assert "status" in res.json() or "version" in res.json()


def test_version(client):
    res = client.get("/version")
    assert res.status_code == 200
    assert res.json()["version"]

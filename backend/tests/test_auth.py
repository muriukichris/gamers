import pytest
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_register_and_login():
    email = "testuser@example.com"
    password = "SecurePass123"
    payload = {"email": email, "password": password, "full_name": "Test User", "role": "user"}
    response = client.post("/api/auth/register", json=payload)
    assert response.status_code in (200, 201)
    assert response.json()["email"] == email

    login_response = client.post("/api/auth/login", data={"username": email, "password": password})
    assert login_response.status_code == 200
    assert "access_token" in login_response.json()

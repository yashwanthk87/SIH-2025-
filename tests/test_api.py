import pytest
from fastapi.testclient import TestClient
from backend.main import app

@pytest.fixture
def client():
    """FastAPI test client"""
    return TestClient(app)

def test_api_health(client):
    """Test if the API is accessible"""
    response = client.get("/api/stats")
    assert response.status_code == 200

def test_analyze_endpoint_small_talk(client):
    """Test small talk detection"""
    response = client.post("/api/analyze", json={"text": "hello"})
    assert response.status_code == 200
    data = response.json()
    assert "intent" in data
    # Menu card should be shown for greetings
    assert "final_response" in data

def test_analyze_endpoint_policy(client):
    """Test policy analysis"""
    response = client.post("/api/analyze", json={"text": "The 20 hour threshold is too high"})
    assert response.status_code == 200
    data = response.json()
    assert data["intent"] in ["policy", "mixed"]
    assert "clause" in data
    assert "enhanced" in data or "final_response" in data

def test_configure_agent(client):
    """Test agent configuration"""
    response = client.post("/api/configure_agent", json={"rage_intensity": 0.8, "region": "USA"})
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert data["config"]["rage_intensity"] == 0.8
    assert data["config"]["region"] == "USA"

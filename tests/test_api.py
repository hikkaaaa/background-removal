from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    """
    Ensure the API starts and returns 200 OK on the root path.
    """
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"status": "operational", "service": "rembg-api"}
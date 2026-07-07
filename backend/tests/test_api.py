import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_health(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_list_products_filters_by_category(client):
    res = client.get("/api/products", params={"category": "ring"})
    assert res.status_code == 200
    products = res.json()
    assert len(products) > 0
    assert all(p["category"] == "ring" for p in products)


def test_get_product_404(client):
    res = client.get("/api/products/does-not-exist")
    assert res.status_code == 404


def test_shortlist_requires_device_id(client):
    res = client.get("/api/shortlist")
    assert res.status_code == 400


def test_shortlist_add_list_delete(client):
    headers = {"X-Device-Id": "pytest-device"}
    item = {
        "kind": "custom",
        "name": "Test Ring",
        "category": "ring",
        "metal": "yellow-gold",
        "gemstone": "none",
        "price": 500,
    }

    res = client.post("/api/shortlist", json=item, headers=headers)
    assert res.status_code == 201
    created = res.json()
    assert created["name"] == "Test Ring"

    res = client.get("/api/shortlist", headers=headers)
    assert res.status_code == 200
    assert any(i["id"] == created["id"] for i in res.json())

    res = client.delete(f"/api/shortlist/{created['id']}", headers=headers)
    assert res.status_code == 204

    res = client.get("/api/shortlist", headers=headers)
    assert all(i["id"] != created["id"] for i in res.json())


def test_chat_fallback_without_azure_config(client):
    res = client.post(
        "/api/esha/chat", json={"messages": [{"role": "user", "content": "hi"}]}
    )
    assert res.status_code == 200
    body = res.json()
    assert body["configured"] is False
    assert "reply" in body

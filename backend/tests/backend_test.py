"""Backend API tests for Design Decor app.
Covers: /api/, /api/status, /api/leads, /api/designs, /api/contact
"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL") or (
    open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].split("\n")[0].strip()
)
API = f"{BASE_URL.rstrip('/')}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root + status regression ----------
class TestRoot:
    def test_root_welcome(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert "Design Decor" in data["message"] or "live" in data["message"].lower()


class TestStatusRegression:
    def test_create_status(self, client):
        r = client.post(f"{API}/status", json={"client_name": "TEST_status_client"})
        assert r.status_code == 200
        data = r.json()
        assert data["client_name"] == "TEST_status_client"
        assert "id" in data and "timestamp" in data

    def test_list_status(self, client):
        r = client.get(f"{API}/status")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        assert any(row.get("client_name") == "TEST_status_client" for row in rows)


# ---------- Leads ----------
class TestLeads:
    created_lead_id = None

    def test_create_lead_success(self, client):
        payload = {
            "name": "TEST_Lead Person",
            "phone": "+919999990000",
            "project_type": "kitchen",
            "budget_range": "5-10L",
            "source": "homepage_configurator",
            "design_snapshot": {"cabinet": "walnut", "countertop": "white"},
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data
        assert "created_at" in data
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["project_type"] == "kitchen"
        TestLeads.created_lead_id = data["id"]

    def test_list_leads_contains_created(self, client):
        r = client.get(f"{API}/leads")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        assert any(row.get("id") == TestLeads.created_lead_id for row in rows)

    def test_create_lead_missing_name(self, client):
        # Empty name should 400 (custom validation)
        r = client.post(f"{API}/leads", json={
            "name": "  ", "phone": "+911234567890",
            "project_type": "kitchen", "budget_range": "5-10L"
        })
        assert r.status_code == 400

    def test_create_lead_missing_phone_field(self, client):
        # Missing required field should 422 (pydantic)
        r = client.post(f"{API}/leads", json={
            "name": "X", "project_type": "kitchen", "budget_range": "5-10L"
        })
        assert r.status_code in (400, 422)


# ---------- Designs ----------
class TestDesigns:
    def test_create_design_kitchen(self, client):
        r = client.post(f"{API}/designs", json={
            "design_type": "kitchen",
            "config": {"cabinet": "walnut_crema", "countertop": "carrara"},
            "label": "TEST_kitchen_one",
        })
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["design_type"] == "kitchen"
        assert data["label"] == "TEST_kitchen_one"
        assert "id" in data

    def test_create_design_wardrobe(self, client):
        r = client.post(f"{API}/designs", json={
            "design_type": "wardrobe",
            "config": {"door_style": "sliding", "finish": "matte_oak"},
        })
        assert r.status_code == 200
        data = r.json()
        assert data["design_type"] == "wardrobe"

    def test_create_design_invalid_type(self, client):
        r = client.post(f"{API}/designs", json={
            "design_type": "bathroom",
            "config": {},
        })
        assert r.status_code == 400

    def test_list_designs(self, client):
        r = client.get(f"{API}/designs")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        assert any(row.get("label") == "TEST_kitchen_one" for row in rows)


# ---------- Contact ----------
class TestContact:
    def test_contact_success(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST_Contact",
            "email": "test_contact@example.com",
            "phone": "+911111111111",
            "message": "Hello, I'd like a consultation.",
        })
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == "test_contact@example.com"
        assert "id" in data and "created_at" in data

    def test_contact_missing_email(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "X", "email": "", "message": "hi"
        })
        assert r.status_code == 400

    def test_contact_missing_message_field(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "X", "email": "a@b.com"
        })
        assert r.status_code in (400, 422)

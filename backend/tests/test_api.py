import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import settings
from app.core.rate_limit import lead_rate_limiter, login_rate_limiter, password_change_rate_limiter
from app.db.base import Base
from app.db.seed import seed_database
from app.db.session import get_db
from app.main import create_app


@pytest.fixture
async def client(tmp_path):
    lead_rate_limiter.reset()
    login_rate_limiter.reset()
    password_change_rate_limiter.reset()
    settings.UPLOAD_DIR = str(tmp_path / "uploads")

    test_engine = create_async_engine("sqlite+aiosqlite:///:memory:")
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    TestSession = async_sessionmaker(bind=test_engine, class_=AsyncSession, expire_on_commit=False)
    async with TestSession() as session:
        await seed_database(session)

    app = create_app()

    async def override_get_db():
        async with TestSession() as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac

    await test_engine.dispose()


async def get_admin_headers(client: AsyncClient) -> dict[str, str]:
    res = await client.post(
        "/api/v1/auth/login",
        json={"email": settings.SEED_ADMIN_EMAIL, "password": settings.SEED_ADMIN_PASSWORD},
    )
    assert res.status_code == 200
    token = res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


async def test_health_and_public_bootstrap(client: AsyncClient):
    h = await client.get("/health")
    assert h.status_code == 200
    assert h.json()["status"] == "ok"

    boot = await client.get("/api/v1/public/bootstrap")
    assert boot.status_code == 200
    data = boot.json()
    assert data["settings"]["company_name"] == "Zetabytes Nepal"
    assert len(data["products"]) == 4
    assert len(data["testimonials"]) == 3


async def test_public_lead_submission_and_admin_crm(client: AsyncClient):
    # Submit a trial lead
    res = await client.post(
        "/api/v1/public/leads",
        json={
            "source": "trial",
            "organization": "Everest Gym",
            "contact_name": "Suman Shrestha",
            "phone": "+977 9841234567",
            "email": "suman@everestgym.com",
            "product_slug": "zean-fitness",
            "plan_label": "Premium",
        },
    )
    assert res.status_code == 201
    lead_id = res.json()["id"]
    assert "wa.me/9716801616" in res.json()["whatsapp_url"]

    # Honeypot rejection
    bot = await client.post(
        "/api/v1/public/leads",
        json={
            "source": "contact",
            "organization": "Spam Co",
            "contact_name": "Bot",
            "phone": "9841234567",
            "website": "https://spam.example",
        },
    )
    assert bot.status_code == 400

    # Admin login & update lead status
    headers = await get_admin_headers(client)
    leads = await client.get("/api/v1/admin/leads", headers=headers)
    assert leads.status_code == 200
    assert len(leads.json()) == 1

    patch = await client.patch(
        f"/api/v1/admin/leads/{lead_id}",
        headers=headers,
        json={"status": "demo_scheduled", "internal_notes": "Demo booked for Sunday 2 PM"},
    )
    assert patch.status_code == 200
    assert patch.json()["status"] == "demo_scheduled"


async def test_admin_cms_edit_reflects_in_public_bootstrap(client: AsyncClient):
    headers = await get_admin_headers(client)

    # Update site settings hero title
    current = (await client.get("/api/v1/admin/settings", headers=headers)).json()
    current["hero_eyebrow"] = "Updated Live From CMS"
    upd = await client.put("/api/v1/admin/settings", headers=headers, json=current)
    assert upd.status_code == 200

    boot = (await client.get("/api/v1/public/bootstrap")).json()
    assert boot["settings"]["hero_eyebrow"] == "Updated Live From CMS"


async def test_change_password_flow(client: AsyncClient):
    headers = await get_admin_headers(client)

    wrong = await client.post(
        "/api/v1/auth/change-password",
        headers=headers,
        json={"current_password": "WrongPassword123", "new_password": "NewStrongPassword!2027"},
    )
    assert wrong.status_code == 400

    short = await client.post(
        "/api/v1/auth/change-password",
        headers=headers,
        json={"current_password": settings.SEED_ADMIN_PASSWORD, "new_password": "short"},
    )
    assert short.status_code == 422

    same = await client.post(
        "/api/v1/auth/change-password",
        headers=headers,
        json={
            "current_password": settings.SEED_ADMIN_PASSWORD,
            "new_password": settings.SEED_ADMIN_PASSWORD,
        },
    )
    assert same.status_code == 400

    new_pw = "NewStrongPassword!2027"
    ok = await client.post(
        "/api/v1/auth/change-password",
        headers=headers,
        json={"current_password": settings.SEED_ADMIN_PASSWORD, "new_password": new_pw},
    )
    assert ok.status_code == 200

    old_login = await client.post(
        "/api/v1/auth/login",
        json={"email": settings.SEED_ADMIN_EMAIL, "password": settings.SEED_ADMIN_PASSWORD},
    )
    assert old_login.status_code == 401

    new_login = await client.post(
        "/api/v1/auth/login",
        json={"email": settings.SEED_ADMIN_EMAIL, "password": new_pw},
    )
    assert new_login.status_code == 200

    # Create a published blog post
    post = await client.post(
        "/api/v1/admin/posts",
        headers=headers,
        json={
            "slug": "nepal-gym-biometrics-guide",
            "title": "How Nepali Gyms Automate Renewals",
            "excerpt": "A practical guide to connecting ZKTeco gates with eSewa renewals.",
            "content_markdown": "# Biometric Gates in Nepal\nFull guide here.",
            "category": "case-study",
            "is_published": True,
        },
    )
    assert post.status_code == 201

    pub_posts = (await client.get("/api/v1/public/posts")).json()
    assert len(pub_posts) == 1
    assert pub_posts[0]["slug"] == "nepal-gym-biometrics-guide"


async def test_media_upload_and_delete(client: AsyncClient):
    headers = await get_admin_headers(client)
    fake_png = b"\x89PNG\r\n\x1a\n" + b"\x00" * 32
    up = await client.post(
        "/api/v1/admin/media",
        headers=headers,
        files={"file": ("dashboard.png", fake_png, "image/png")},
        data={"alt_text": "Zean Dashboard"},
    )
    assert up.status_code == 201
    asset = up.json()
    assert asset["url"].startswith("/uploads/")

    delete_res = await client.delete(f"/api/v1/admin/media/{asset['id']}", headers=headers)
    assert delete_res.status_code == 204

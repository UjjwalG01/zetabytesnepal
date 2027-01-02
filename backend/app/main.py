from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.v1 import admin_cms, admin_leads, admin_media, auth, public
from app.core.config import settings
from app.db.base import Base
from app.db.session import engine
from app.models import cms as _cms_models  # noqa: F401


@asynccontextmanager
async def lifespan(_: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield


def create_app() -> FastAPI:
    is_prod = settings.ENVIRONMENT.strip().lower() == "production"
    app = FastAPI(
        title=settings.APP_NAME,
        version="1.0.0",
        docs_url=None if is_prod else "/docs",
        redoc_url=None if is_prod else "/redoc",
        openapi_url=None if is_prod else "/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )

    app.mount("/uploads", StaticFiles(directory=str(settings.upload_path)), name="uploads")

    api_prefix = "/api/v1"
    app.include_router(auth.router, prefix=api_prefix)
    app.include_router(public.router, prefix=api_prefix)
    app.include_router(admin_cms.router, prefix=api_prefix)
    app.include_router(admin_leads.router, prefix=api_prefix)
    app.include_router(admin_media.router, prefix=api_prefix)

    @app.get("/health", tags=["health"])
    async def health() -> dict[str, str]:
        return {"status": "ok", "service": settings.APP_NAME, "environment": settings.ENVIRONMENT}

    return app


app = create_app()

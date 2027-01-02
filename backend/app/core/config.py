from pathlib import Path
from pydantic import model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parent.parent.parent
INSECURE_DEFAULTS = {"change-me-in-production", "ChangeMe@Zeta2026", "zetabytes_dev_pass", ""}


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    APP_NAME: str = "Zetabytes Nepal CMS API"
    ENVIRONMENT: str = "development"
    DEBUG: bool = False

    DATABASE_URL: str = "sqlite+aiosqlite:///./zetabytes_dev.db"

    SECRET_KEY: str = "change-me-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 14

    CORS_ORIGINS: str = "http://localhost:8080,http://127.0.0.1:8080"

    SEED_ADMIN_EMAIL: str = "admin@zetabytesnepal.com.np"
    SEED_ADMIN_PASSWORD: str = "ChangeMe@Zeta2026"
    SEED_ADMIN_NAME: str = "Zetabytes Admin"

    UPLOAD_DIR: str = "uploads"
    MAX_UPLOAD_MB: int = 5

    # Optional SMTP settings for direct email replies from CMS
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM_EMAIL: str = ""
    SMTP_USE_TLS: bool = True

    @model_validator(mode="after")
    def validate_production_secrets(self) -> "Settings":
        if self.ENVIRONMENT.strip().lower() == "production":
            if self.SECRET_KEY.strip() in INSECURE_DEFAULTS or len(self.SECRET_KEY.strip()) < 32:
                raise ValueError(
                    "Production SECRET_KEY must be set to a random value of at least 32 characters."
                )
            if self.SEED_ADMIN_PASSWORD.strip() in INSECURE_DEFAULTS or len(self.SEED_ADMIN_PASSWORD.strip()) < 12:
                raise ValueError(
                    "Production SEED_ADMIN_PASSWORD must be changed from default and be at least 12 characters."
                )
        return self

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

    @property
    def upload_path(self) -> Path:
        p = Path(self.UPLOAD_DIR)
        if not p.is_absolute():
            p = BASE_DIR / p
        p.mkdir(parents=True, exist_ok=True)
        return p


settings = Settings()

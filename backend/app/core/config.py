import os
from functools import lru_cache
from typing import List

from pydantic import BaseSettings, Field, RedisDsn, AnyHttpUrl


class Settings(BaseSettings):
    PROJECT_NAME: str = "Gamer"
    MONGO_URI: str = Field(..., env="MONGO_URI")
    MONGO_DB: str = Field(default="gamer")
    JWT_SECRET_KEY: str = Field(..., env="JWT_SECRET_KEY")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REDIS_URL: RedisDsn = Field(..., env="REDIS_URL")
    CELERY_BROKER_URL: RedisDsn = Field(..., env="CELERY_BROKER_URL")
    CELERY_RESULT_BACKEND: RedisDsn = Field(..., env="CELERY_RESULT_BACKEND")
    CORS_ORIGINS: List[AnyHttpUrl] = Field(default=["http://localhost:5173", "http://127.0.0.1:5173"])
    TELEGRAM_BOT_TOKEN: str = Field(default="", env="TELEGRAM_BOT_TOKEN")
    TELEGRAM_CHAT_ID: str = Field(default="", env="TELEGRAM_CHAT_ID")
    SMTP_HOST: str = Field(default="", env="SMTP_HOST")
    SMTP_PORT: int = Field(default=587, env="SMTP_PORT")
    SMTP_USERNAME: str = Field(default="", env="SMTP_USERNAME")
    SMTP_PASSWORD: str = Field(default="", env="SMTP_PASSWORD")
    EMAIL_FROM: str = Field(default="no-reply@gamer.local", env="EMAIL_FROM")

    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

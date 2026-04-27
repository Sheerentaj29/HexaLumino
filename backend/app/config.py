from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Hexaware Lumino"
    database_url: str = "sqlite:///./lumino.db"
    secret_key: str = "change-me-in-production-use-a-long-random-string"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    # OTP TTL in minutes (demo only)
    otp_expire_minutes: int = 10
    # Hardcoded demo OTP — replace with real SMS/email service in production
    demo_otp: str = "1234"
    google_client_id: str | None = None

    class Config:
        env_file = ".env"


settings = Settings()

from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    supabase_url: str
    supabase_key: str
    database_url: str
    secret_key: str
    environment: str = "development"
    max_upload_size_mb: int = 10

    class Config:
        env_file = ".env"

settings = Settings()
from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
env_path = BASE_DIR/ "backend" / ".env"
# print(env_path)

# postgresql ---------------------------------------------------------------------------
class Settings(BaseSettings) :
    # Postgresql 
    POSTGRES_USER : str 
    POSTGRES_PASSWORD: str
    POSTGRES_SERVER: str
    POSTGRES_PORT : int 
    POSTGRES_DB: str
    DATABASE_ECHO:bool

    model_config = SettingsConfigDict(
        env_file=env_path,
        extra="ignore"
    )

settings = Settings()
print(settings)
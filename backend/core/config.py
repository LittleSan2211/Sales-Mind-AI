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
    DATABASE_ECHO:bool = False  

    # Security & JWT 
    SECRET_KEY: str 
    ALGORITHM: str 
    ACCESS_TOKEN_EXPIRE_MINUTES: int 
    my_email : str 
    password : str

    model_config = SettingsConfigDict(
        env_file=env_path,
        extra="ignore"
    )

settings = Settings()
print(settings)
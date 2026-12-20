# psycopg2-binary : it is a  postgresql driver 
# 3 parts : 
# 1. engine : establish connection between postgresql and fastapi 
# 2. session : it contain read, insert update, delete
# 3. Connection Pool : resue the previous connection instead of new connect everytime.

from typing import Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from core.config import settings
from passlib.context import CryptContext

# Bcrypt algorithm context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """User ke typed plain password ko database ke hashed password se compare karta hai."""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    """Naye user register hote waqt plain password ko hash karne ke liye."""
    return pwd_context.hash(password)

DATABASE_URL = (
    f"postgresql+psycopg2://"
    f"{settings.POSTGRES_USER}:"
    f"{settings.POSTGRES_PASSWORD}@"
    f"{settings.POSTGRES_SERVER}:"
    f"{settings.POSTGRES_PORT}/"
    f"{settings.POSTGRES_DB}"
)

# preparation for cnnection database still database not connected (Connection Pool implicitly managed)
engine = create_engine(             
    DATABASE_URL,
    echo=settings.DATABASE_ECHO,
    pool_pre_ping=True  # Dynamic handle stale connections
)

# it create a new session 
SessionLocal = sessionmaker(
    autocommit = False,
    autoflush=False,
    bind=engine                   # kis daatabase se baat karni hai 
)

# FastAPI Dependency: Request dynamic DB session handler
def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
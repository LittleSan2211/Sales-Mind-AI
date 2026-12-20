# core/security.py
from datetime import datetime, timedelta, timezone
from typing import Any, Union, Optional
import jwt
from core.config import settings
import bcrypt

# pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Plain password ko hashed password se compare karta hai."""
    return bcrypt.checkpw(
        plain_password.encode("utf-8"),
        hashed_password.encode("utf-8")
    )

def get_password_hash(password: str) -> str:
    """Plain password ka Bcrypt hash generate karta hai."""
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

def create_access_token(subject: Union[str, Any], expires_delta: timedelta | Optional[timedelta] = None) -> str : 
    """User ID / Email ke liye signed JWT Access Token generate karta hai.""" 
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta 
    else :
        expire = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES) 

    to_encode = {
        "exp" : expire,
        "sub" : str(subject)
    }

    encoded_jwt = jwt.encode(
        to_encode,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )

    return encoded_jwt

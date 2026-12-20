from fastapi import Depends, HTTPException, status 
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select
import jwt 
from core.config import settings
from core.enums import UserStatus, UserRole
from sqlalchemy.orm import Session
from database.session import get_db

from models import User
from uuid import UUID

# Ye FastAPI ko batata hai ki token request ke "Authorization: Bearer <token>" header mein aayega
security = HTTPBearer()
def get_current_user(
        credentials : HTTPAuthorizationCredentials = Depends(security), 
        db : Session = Depends(get_db)) -> User :

    token = credentials.credentials

    """Har protected API request par token verify karke current User return karega."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials or token expired",
        headers={"WWW-Authenticate": "Bearer"}
    )

    try :
        # 1. Token decode  using SECRET_KEY
        payload = jwt.decode(token, 
                             settings.SECRET_KEY,
                             algorithms=[settings.ALGORITHM])

        user_id = payload.get("sub")
        if user_id is None :
            raise credentials_exception
        
    except jwt.PyJWTError :
        # Agar token fake hai ya 
        raise credentials_exception 

    # fetch user from database 
    user = db.scalar(select(User). where(User.id == UUID(user_id)))
    if user is None :
        raise credentials_exception

    if user.status != UserStatus.ACTIVE :
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive or suspended user"
        )

    return user

# Extra: Sirf Admin routes protect karne ke liye dependency
def get_current_admin(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin privileges required"
        )
    return current_user
    

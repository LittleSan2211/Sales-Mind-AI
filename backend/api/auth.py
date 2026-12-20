from datetime import datetime
from typing import Any
from fastapi import APIRouter, HTTPException, status, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session 
from database.session import get_db

from core.enums import UserRole, UserStatus
from core.security import verify_password, get_password_hash, create_access_token
from models.user import User
from sqlalchemy import Select

from schemas.auth import UserResponseSchema, TokenResponseSchema, UserRegisterSchema
from api.des import get_current_user

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)

# ----------------------------------------------------------------------------------------------
# Register User 

@router.post("/register", response_model=UserResponseSchema, status_code=status.HTTP_201_CREATED)
def register_user(payload: UserRegisterSchema, db: Session = Depends(get_db) ) -> Any:
    """Business Owner registration endpoint."""
    # Email existing check
    existing_user = db.scalar(Select(User).where(User.email == payload.email))
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists."
        )

    # User instance creation and owner id here is null here . 
    new_user = User(
        name=payload.name,
        email=payload.email,
        password_hash=get_password_hash(payload.password),
        role=UserRole.BUSINESS_USER,
        status=UserStatus.ACTIVE
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return new_user

# --------------------------------------------------------------------------------------
# Login User

class LoginSchema(BaseModel):
    email: str 
    password : str 

@router.post("/login", response_model=TokenResponseSchema)
def login_user(payload: LoginSchema, db: Session = Depends(get_db)) -> Any:
    """User authentication & JWT token generation.""" 
    user = db.scalar(Select(User).where(User.email == payload.email))

    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail = "Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )
    if user.status != UserStatus.ACTIVE :
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail = "User account is inactive or suspended"
        )

    access_token = create_access_token(subject=user.id)

    return {
        "access_token" : access_token,
        "token_type" : "bearer",
        "user": user
    }

@router.get("/me", response_model=UserResponseSchema)
def me(current_user : User = Depends(get_current_user)) : 
    return current_user

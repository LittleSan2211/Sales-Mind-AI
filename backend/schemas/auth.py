# schemas/auth.py 
# schemas/auth.py
from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional
from uuid import UUID
from core.enums import UserRole, UserStatus

# ---------------------------------------------
# Request Schemas (Frontend -> Backend)
# --------------------------------------------- 
class UserRegisterSchema(BaseModel):
    name: str 
    email: EmailStr 
    password: str 

class LoginSchema(BaseModel) :
    email: EmailStr 
    password: str 


# ---------------------------------------------
# Response Schemas (Backend -> Frontend)
# --------------------------------------------- 
class UserResponseSchema(BaseModel):
    id: UUID
    name: str
    email: EmailStr 
    role: UserRole
    status: UserStatus

    model_config = ConfigDict(from_attributes=True)

class TokenResponseSchema(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponseSchema


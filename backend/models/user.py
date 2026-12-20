import uuid 
from sqlalchemy import Enum as SQLEnum, String , DateTime, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from datetime import datetime
from sqlalchemy import ForeignKey

from database.base import Base   
from core.enums import UserRole, UserStatus           

class User(Base):
    __tablename__ = "users"

    id : Mapped[uuid.UUID] = mapped_column(
                                           UUID(as_uuid=True),
                                           primary_key=True,
                                           default=uuid.uuid4, # Python side default
                                           ) 

    name : Mapped[str] = mapped_column(
                                      String(255),
                                      nullable=False)

    email : Mapped[str] = mapped_column(
                                        String(255),
                                        unique=True,
                                        index=True,
                                        nullable=False)

    password_hash : Mapped[str] = mapped_column(
                                        String(255),
                                        nullable=False)

    role : Mapped[UserRole] = mapped_column(
                                        SQLEnum(UserRole),
                                        default=UserRole.BUSINESS_USER,
                                        nullable=False)

    status : Mapped[UserStatus] = mapped_column(
                                          SQLEnum(UserStatus),      # ACTIVE, INACTIVE, SUSPENDED
                                          default=UserStatus.ACTIVE,
                                          nullable=False)

    # Self-Referential FK: Business Owner ki ID, Team Members ke liye mandatory hogi
    owner_id: Mapped[uuid.UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True)

    created_at : Mapped[datetime] = mapped_column(
                                                DateTime(timezone=True),
                                                server_default=func.now(),
                                                nullable=False)

    updated_at : Mapped[datetime] = mapped_column(
                                                    DateTime(timezone=True),
                                                    server_default=func.now(),
                                                    onupdate=func.now(),
                                                    nullable=False)

    # Relationships
    team_members: Mapped[list["User"]] = relationship("User", back_populates="owner")
    owner: Mapped["User | None"] = relationship("User", back_populates="team_members", remote_side=[id]) 

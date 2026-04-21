from sqlalchemy import Boolean, Column, Date, Integer, String, DateTime, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    phone = Column(String, unique=True, index=True, nullable=True)
    full_name = Column(String, nullable=False)
    nick_name = Column(String, nullable=True)
    date_of_birth = Column(Date, nullable=True)
    gender = Column(String, nullable=True)          # male | female | other | prefer_not_to_say
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    role = Column(String, default="student")        # student | instructor | admin
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # OTP reset flow — stored transiently, cleared after use
    reset_otp = Column(String, nullable=True)
    reset_otp_expiry = Column(DateTime(timezone=True), nullable=True)

    # Extended profile fields
    college_name = Column(String, nullable=True)
    year_of_study = Column(String, nullable=True)   # "1st" | "2nd" | "3rd" | "4th" | "Working Professional"
    interests = Column(Text, nullable=True)          # JSON array stored as string

    enrollments = relationship("Enrollment", back_populates="user")

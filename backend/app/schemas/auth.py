import json
import re
from datetime import date
from typing import Literal

from pydantic import BaseModel, EmailStr, field_validator, model_validator


# ── helpers ──────────────────────────────────────────────────────────────────

def _mask_email(email: str) -> str:
    local, domain = email.split("@")
    return local[:2] + "***@" + domain


def _mask_phone(phone: str) -> str:
    return phone[:3] + "****" + phone[-3:]


# ── register ─────────────────────────────────────────────────────────────────

class UserRegister(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    phone: str | None = None
    date_of_birth: date | None = None
    gender: Literal["male", "female", "other", "prefer_not_to_say"] | None = None
    nick_name: str | None = None

    @field_validator("password")
    @classmethod
    def password_strength(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters")
        return v

    @field_validator("phone")
    @classmethod
    def phone_format(cls, v: str | None) -> str | None:
        if v is None:
            return v
        if not re.fullmatch(r"\+?\d{7,15}", v):
            raise ValueError("Invalid phone number")
        return v


# ── login ─────────────────────────────────────────────────────────────────────

class UserLogin(BaseModel):
    email: EmailStr
    password: str


class GoogleAuthRequest(BaseModel):
    credential: str | None = None
    # Keep these for backward compatibility during transition or for fallback mock mode
    email: EmailStr | None = None
    full_name: str | None = None


# ── forgot-password ───────────────────────────────────────────────────────────

class ForgotPasswordRequest(BaseModel):
    email: EmailStr | None = None
    phone: str | None = None

    @model_validator(mode="after")
    def one_of_email_or_phone(self) -> "ForgotPasswordRequest":
        if not self.email and not self.phone:
            raise ValueError("Provide either email or phone")
        if self.email and self.phone:
            raise ValueError("Provide only one of email or phone")
        return self


class ForgotPasswordResponse(BaseModel):
    message: str
    contact_masked: str


# ── verify-otp ────────────────────────────────────────────────────────────────

class VerifyOtpRequest(BaseModel):
    otp_code: str
    email: EmailStr | None = None
    phone: str | None = None

    @model_validator(mode="after")
    def one_of(self) -> "VerifyOtpRequest":
        if not self.email and not self.phone:
            raise ValueError("Provide the same email or phone used in forgot-password")
        return self


class VerifyOtpResponse(BaseModel):
    message: str
    reset_token: str


# ── verify-email-otp (signup flow) ───────────────────────────────────────────

class VerifyEmailOtpRequest(BaseModel):
    otp_code: str
    email: EmailStr


class VerifyEmailOtpResponse(BaseModel):
    message: str


# ── reset-password ────────────────────────────────────────────────────────────

class ResetPasswordRequest(BaseModel):
    new_password: str
    confirm_password: str

    @model_validator(mode="after")
    def passwords_match(self) -> "ResetPasswordRequest":
        if self.new_password != self.confirm_password:
            raise ValueError("Passwords do not match")
        if len(self.new_password) < 8:
            raise ValueError("Password must be at least 8 characters")
        return self


# ── tokens ────────────────────────────────────────────────────────────────────

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserOut"


class TokenData(BaseModel):
    sub: str | None = None
    scope: str = "access"


# ── user out ──────────────────────────────────────────────────────────────────

class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    nick_name: str | None
    phone: str | None
    date_of_birth: date | None
    gender: str | None
    role: str
    is_active: bool
    college_name: str | None = None
    year_of_study: str | None = None
    interests: list[str] | None = None

    model_config = {"from_attributes": True}

    @model_validator(mode="before")
    @classmethod
    def parse_interests(cls, data):
        # SQLAlchemy model instance → dict-like access via __dict__
        if not isinstance(data, dict):
            raw = getattr(data, "interests", None)
            if isinstance(raw, str):
                try:
                    return {**{c.key: getattr(data, c.key) for c in data.__table__.columns}, "interests": json.loads(raw)}
                except Exception:
                    pass
            return data
        # Plain dict (e.g. from API response)
        raw = data.get("interests")
        if isinstance(raw, str):
            try:
                return {**data, "interests": json.loads(raw)}
            except (json.JSONDecodeError, ValueError):
                pass
        return data


# ── update profile (used by profile router) ───────────────────────────────────

class ProfileUpdate(BaseModel):
    full_name: str | None = None
    nick_name: str | None = None
    phone: str | None = None
    date_of_birth: date | None = None
    gender: Literal["male", "female", "other", "prefer_not_to_say"] | None = None
    password: str | None = None

import json
import re
from datetime import date
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, field_validator
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.routers.auth import get_current_user, hash_password
from app.schemas.auth import ProfileUpdate, UserOut

router = APIRouter(prefix="/profile", tags=["Profile"])


class ProfileSetup(BaseModel):
    full_name: str
    nick_name: str | None = None
    date_of_birth: date | None = None
    phone: str | None = None
    gender: Literal["male", "female", "other", "prefer_not_to_say"] | None = None
    college_name: str | None = None
    year_of_study: str | None = None
    interests: list[str] | None = None

    @field_validator("phone")
    @classmethod
    def phone_format(cls, v: str | None) -> str | None:
        if v is None:
            return v
        if not re.fullmatch(r"\+?\d{7,15}", v):
            raise ValueError("Invalid phone number")
        return v


@router.get("/", response_model=UserOut, summary="Get current user profile")
def get_profile(current_user: User = Depends(get_current_user)):
    return current_user


@router.put("/", response_model=UserOut, summary="Update current user profile")
def update_profile(
    payload: ProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    update_data = payload.model_dump(exclude_unset=True)

    if "password" in update_data:
        current_user.hashed_password = hash_password(update_data.pop("password"))

    for field, value in update_data.items():
        setattr(current_user, field, value)

    db.commit()
    db.refresh(current_user)
    return current_user


@router.patch("/setup", response_model=UserOut, summary="Complete profile setup after registration")
def setup_profile(
    payload: ProfileSetup,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if payload.phone and payload.phone != current_user.phone:
        conflict = (
            db.query(User)
            .filter(User.phone == payload.phone, User.id != current_user.id)
            .first()
        )
        if conflict:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This phone number is already linked to another account",
            )

    data = payload.model_dump(exclude_unset=True)

    # Serialize interests list to JSON string for storage
    if "interests" in data and data["interests"] is not None:
        data["interests"] = json.dumps(data["interests"])

    for field, value in data.items():
        setattr(current_user, field, value)

    db.commit()
    db.refresh(current_user)
    return current_user

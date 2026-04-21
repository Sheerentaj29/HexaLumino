from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.routers.auth import get_current_user

router = APIRouter(prefix="/certificate", tags=["Certificate"])


class SendEmailRequest(BaseModel):
    course_id: int


@router.post("/send-email", summary="Send certificate to user email (demo)")
def send_certificate_email(
    payload: SendEmailRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {"message": f"Certificate sent to {current_user.email}"}

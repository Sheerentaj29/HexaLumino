from datetime import date
from pydantic import BaseModel


class CertificateOut(BaseModel):
    certificate_id: str
    student_name: str
    course_title: str
    issued_on: date
    course_id: int

    model_config = {"from_attributes": True}

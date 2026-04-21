from pydantic import BaseModel
from datetime import datetime


class CourseCreate(BaseModel):
    title: str
    description: str | None = None
    thumbnail_url: str | None = None
    price: float = 0.0
    category: str | None = None
    level: str = "beginner"
    rating: float = 0.0
    students_count: int = 0
    duration_hours: float = 0.0


class CourseUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    thumbnail_url: str | None = None
    price: float | None = None
    category: str | None = None
    level: str | None = None
    rating: float | None = None
    students_count: int | None = None
    duration_hours: float | None = None


class CourseOut(BaseModel):
    id: int
    title: str
    description: str | None
    thumbnail_url: str | None
    instructor_id: int
    price: float
    category: str | None
    level: str
    rating: float
    students_count: int
    duration_hours: float
    created_at: datetime

    model_config = {"from_attributes": True}


class EnrollmentOut(BaseModel):
    id: int
    user_id: int
    course_id: int
    enrolled_at: datetime
    progress: float

    model_config = {"from_attributes": True}

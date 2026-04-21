from datetime import date
from pydantic import BaseModel


class LogActivityRequest(BaseModel):
    minutes_spent: float
    course_id: int | None = None
    activity_date: date | None = None   # defaults to today server-side


class DayActivity(BaseModel):
    date: date
    day_label: str          # "Mon", "Tue", …
    day_number: int         # 1–31
    minutes_spent: float
    is_active: bool


class StreakOut(BaseModel):
    current_streak: int
    longest_streak: int
    weekly_activity: list[DayActivity]
    total_minutes: float

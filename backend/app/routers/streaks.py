from datetime import date, timedelta

from fastapi import APIRouter, Depends, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.streak import StreakActivity
from app.models.user import User
from app.routers.auth import get_current_user
from app.schemas.streak import DayActivity, LogActivityRequest, StreakOut

router = APIRouter(prefix="/streaks", tags=["Streaks"])

DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def _compute_streaks(db: Session, user_id: int) -> tuple[int, int]:
    """Return (current_streak, longest_streak) in days."""
    rows = (
        db.query(StreakActivity.activity_date)
        .filter(StreakActivity.user_id == user_id)
        .distinct()
        .order_by(StreakActivity.activity_date.desc())
        .all()
    )
    active_dates = sorted({r.activity_date for r in rows}, reverse=True)
    if not active_dates:
        return 0, 0

    today = date.today()
    # current streak — must include today or yesterday to be "live"
    current = 0
    check = today
    for d in active_dates:
        if d == check or d == check - timedelta(days=1):
            current += 1
            check = d - timedelta(days=1)
        else:
            break

    # longest streak (full scan)
    longest = cur = 1
    for i in range(1, len(active_dates)):
        if (active_dates[i - 1] - active_dates[i]).days == 1:
            cur += 1
            longest = max(longest, cur)
        else:
            cur = 1

    return current, longest


def _weekly_activity(db: Session, user_id: int) -> list[DayActivity]:
    """Mon–Sun of the current ISO week."""
    today = date.today()
    monday = today - timedelta(days=today.weekday())
    week_dates = [monday + timedelta(days=i) for i in range(7)]

    rows = (
        db.query(
            StreakActivity.activity_date,
            func.sum(StreakActivity.minutes_spent).label("total_minutes"),
        )
        .filter(
            StreakActivity.user_id == user_id,
            StreakActivity.activity_date >= monday,
            StreakActivity.activity_date <= monday + timedelta(days=6),
        )
        .group_by(StreakActivity.activity_date)
        .all()
    )
    minutes_by_date = {r.activity_date: float(r.total_minutes) for r in rows}

    return [
        DayActivity(
            date=d,
            day_label=DAY_LABELS[d.weekday()],
            day_number=d.day,
            minutes_spent=minutes_by_date.get(d, 0.0),
            is_active=d in minutes_by_date,
        )
        for d in week_dates
    ]


@router.get("/me", response_model=StreakOut, summary="Get my streak data")
def get_my_streaks(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    current, longest = _compute_streaks(db, current_user.id)
    weekly = _weekly_activity(db, current_user.id)
    total = (
        db.query(func.sum(StreakActivity.minutes_spent))
        .filter(StreakActivity.user_id == current_user.id)
        .scalar()
        or 0.0
    )
    return StreakOut(
        current_streak=current,
        longest_streak=longest,
        weekly_activity=weekly,
        total_minutes=float(total),
    )


@router.post(
    "/log-activity",
    response_model=StreakOut,
    status_code=status.HTTP_201_CREATED,
    summary="Log learning activity for today",
)
def log_activity(
    payload: LogActivityRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    activity_date = payload.activity_date or date.today()

    # Accumulate minutes for the same date + course combo
    existing = (
        db.query(StreakActivity)
        .filter(
            StreakActivity.user_id == current_user.id,
            StreakActivity.activity_date == activity_date,
            StreakActivity.course_id == payload.course_id,
        )
        .first()
    )
    if existing:
        existing.minutes_spent += payload.minutes_spent
    else:
        db.add(
            StreakActivity(
                user_id=current_user.id,
                course_id=payload.course_id,
                activity_date=activity_date,
                minutes_spent=payload.minutes_spent,
            )
        )
    db.commit()

    # Return fresh streak data
    current, longest = _compute_streaks(db, current_user.id)
    weekly = _weekly_activity(db, current_user.id)
    total = (
        db.query(func.sum(StreakActivity.minutes_spent))
        .filter(StreakActivity.user_id == current_user.id)
        .scalar()
        or 0.0
    )
    return StreakOut(
        current_streak=current,
        longest_streak=longest,
        weekly_activity=weekly,
        total_minutes=float(total),
    )

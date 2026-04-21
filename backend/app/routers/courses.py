import uuid
from datetime import date

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.certificate import Certificate
from app.models.course import Course, Enrollment
from app.models.user import User
from app.routers.auth import get_current_user
from app.schemas.certificate import CertificateOut
from app.schemas.course import CourseCreate, CourseOut, CourseUpdate, EnrollmentOut

router = APIRouter(prefix="/courses", tags=["Courses"])


# ── helpers ───────────────────────────────────────────────────────────────────

def _course_or_404(course_id: int, db: Session) -> Course:
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course


# ── MUST be declared before /{course_id} to avoid route shadowing ─────────────

@router.get("/categories", response_model=list[str], summary="List all unique categories")
def list_categories(db: Session = Depends(get_db)):
    rows = (
        db.query(Course.category)
        .filter(Course.category.isnot(None))
        .distinct()
        .order_by(Course.category)
        .all()
    )
    return [r.category for r in rows]


@router.get("/popular", response_model=list[CourseOut], summary="Top courses by student count")
def popular_courses(limit: int = 10, db: Session = Depends(get_db)):
    return (
        db.query(Course)
        .order_by(Course.students_count.desc())
        .limit(limit)
        .all()
    )


@router.get("/my/enrollments", response_model=list[EnrollmentOut], summary="My enrolled courses")
def my_enrollments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return db.query(Enrollment).filter(Enrollment.user_id == current_user.id).all()


# ── general list with optional search & category filter ───────────────────────

@router.get("/", response_model=list[CourseOut])
def list_courses(
    search: str | None = None,
    category: str | None = None,
    skip: int = 0,
    limit: int = 40,
    db: Session = Depends(get_db),
):
    q = db.query(Course)
    if search:
        q = q.filter(Course.title.ilike(f"%{search}%"))
    if category:
        q = q.filter(Course.category == category)
    return q.offset(skip).limit(limit).all()


# ── CRUD ──────────────────────────────────────────────────────────────────────

@router.get("/{course_id}", response_model=CourseOut)
def get_course(course_id: int, db: Session = Depends(get_db)):
    return _course_or_404(course_id, db)


@router.post("/", response_model=CourseOut, status_code=status.HTTP_201_CREATED)
def create_course(
    payload: CourseCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.role not in ("instructor", "admin"):
        raise HTTPException(status_code=403, detail="Only instructors can create courses")
    course = Course(**payload.model_dump(), instructor_id=current_user.id)
    db.add(course)
    db.commit()
    db.refresh(course)
    return course


@router.put("/{course_id}", response_model=CourseOut)
def update_course(
    course_id: int,
    payload: CourseUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    course = _course_or_404(course_id, db)
    if course.instructor_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(course, field, value)
    db.commit()
    db.refresh(course)
    return course


@router.delete("/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_course(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    course = _course_or_404(course_id, db)
    if course.instructor_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    db.delete(course)
    db.commit()


# ── enrollment ────────────────────────────────────────────────────────────────

@router.post("/{course_id}/enroll", response_model=EnrollmentOut)
def enroll(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    _course_or_404(course_id, db)
    existing = (
        db.query(Enrollment)
        .filter(Enrollment.user_id == current_user.id, Enrollment.course_id == course_id)
        .first()
    )
    if existing:
        raise HTTPException(status_code=400, detail="Already enrolled")
    enrollment = Enrollment(user_id=current_user.id, course_id=course_id)
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)
    return enrollment


# ── certificate ───────────────────────────────────────────────────────────────

@router.get("/{course_id}/certificate", response_model=CertificateOut,
            summary="Get or auto-issue a completion certificate")
def get_certificate(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    course = _course_or_404(course_id, db)

    # Verify the user is enrolled
    enrollment = (
        db.query(Enrollment)
        .filter(Enrollment.user_id == current_user.id, Enrollment.course_id == course_id)
        .first()
    )
    if not enrollment:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Enroll in this course first to receive a certificate",
        )

    # Return existing certificate or auto-issue
    cert = (
        db.query(Certificate)
        .filter(Certificate.user_id == current_user.id, Certificate.course_id == course_id)
        .first()
    )
    if not cert:
        cert = Certificate(
            certificate_id=f"SK{uuid.uuid4().hex[:8].upper()}",
            user_id=current_user.id,
            course_id=course_id,
            issued_on=date.today(),
        )
        db.add(cert)
        db.commit()
        db.refresh(cert)

    return CertificateOut(
        certificate_id=cert.certificate_id,
        student_name=current_user.full_name,
        course_title=course.title,
        issued_on=cert.issued_on,
        course_id=course_id,
    )

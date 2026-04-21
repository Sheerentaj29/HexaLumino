"""
Run from the backend/ directory:
    python -m app.utils.seed

Idempotent — safe to run multiple times. Skips records that already exist.
"""
import sys
import os

# Ensure project root is on the path when run as a module
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

from app.database import SessionLocal, Base, engine
import app.models.user    # noqa: F401 — register models with Base
import app.models.course  # noqa: F401

from app.models.user import User
from app.models.course import Course
from app.routers.auth import hash_password

# ---------------------------------------------------------------------------
# Seed data
# ---------------------------------------------------------------------------

INSTRUCTOR = {
    "email": "instructor@lumino.com",
    "password": "Lumino@123",
    "full_name": "Dr. Priya Ramanujan",
    "role": "instructor",
}

COURSES = [
    dict(
        title="Python for Data Science",
        category="Data Science",
        price=1999.0,
        rating=4.7,
        students_count=84200,
        level="beginner",
        duration_hours=32.0,
        description=(
            "Learn Python programming for data analysis, visualization and "
            "machine learning fundamentals."
        ),
    ),
    dict(
        title="Full Stack Java Development",
        category="Software Development",
        price=2999.0,
        rating=4.5,
        students_count=62400,
        level="intermediate",
        duration_hours=48.0,
        description=(
            "Master Java with Spring Boot, REST APIs, Hibernate and MySQL "
            "for enterprise applications."
        ),
    ),
    dict(
        title="Artificial Intelligence Fundamentals",
        category="Artificial Intelligence",
        price=2499.0,
        rating=4.8,
        students_count=91500,
        level="beginner",
        duration_hours=28.0,
        description=(
            "Explore core AI concepts including machine learning, neural networks "
            "and real-world applications."
        ),
    ),
    dict(
        title="Cloud Computing with AWS",
        category="Cloud Technology",
        price=3499.0,
        rating=4.6,
        students_count=53800,
        level="intermediate",
        duration_hours=36.0,
        description=(
            "Deploy scalable applications on AWS using EC2, S3, Lambda "
            "and cloud-native services."
        ),
    ),
    dict(
        title="Agile & Scrum Methodology",
        category="Project Management",
        price=999.0,
        rating=4.4,
        students_count=47300,
        level="beginner",
        duration_hours=12.0,
        description=(
            "Understand Agile frameworks, Scrum ceremonies and how to deliver "
            "projects iteratively."
        ),
    ),
    dict(
        title="Cybersecurity Essentials",
        category="Cybersecurity",
        price=2799.0,
        rating=4.5,
        students_count=38600,
        level="intermediate",
        duration_hours=24.0,
        description=(
            "Learn threat detection, ethical hacking basics, network security "
            "and compliance standards."
        ),
    ),
    dict(
        title="React & Node.js Web Development",
        category="Software Development",
        price=2299.0,
        rating=4.6,
        students_count=71200,
        level="intermediate",
        duration_hours=40.0,
        description=(
            "Build modern full-stack web applications using React, Node.js, "
            "Express and MongoDB."
        ),
    ),
    dict(
        title="Data Analytics with Power BI",
        category="Data Science",
        price=1799.0,
        rating=4.3,
        students_count=44100,
        level="beginner",
        duration_hours=20.0,
        description=(
            "Transform raw business data into actionable insights using "
            "Power BI dashboards and DAX."
        ),
    ),
    dict(
        title="DevOps & CI/CD Pipeline",
        category="Cloud Technology",
        price=3199.0,
        rating=4.7,
        students_count=29800,
        level="advanced",
        duration_hours=44.0,
        description=(
            "Master Docker, Kubernetes, Jenkins and GitHub Actions for "
            "modern DevOps workflows."
        ),
    ),
    dict(
        title="Business Communication & Leadership",
        category="Soft Skills",
        price=799.0,
        rating=4.2,
        students_count=112000,
        level="beginner",
        duration_hours=16.0,
        description=(
            "Develop professional communication, leadership mindset and "
            "workplace effectiveness skills."
        ),
    ),
]

# ---------------------------------------------------------------------------

def run():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # ── Instructor ──────────────────────────────────────────────────────
        instructor = db.query(User).filter(User.email == INSTRUCTOR["email"]).first()
        if instructor:
            print(f"[skip] instructor already exists: {instructor.email}")
        else:
            instructor = User(
                email=INSTRUCTOR["email"],
                full_name=INSTRUCTOR["full_name"],
                hashed_password=hash_password(INSTRUCTOR["password"]),
                role=INSTRUCTOR["role"],
                is_active=True,
            )
            db.add(instructor)
            db.commit()
            db.refresh(instructor)
            print(f"[created] instructor: {instructor.email}")

        # ── Courses ─────────────────────────────────────────────────────────
        created = 0
        skipped = 0
        for data in COURSES:
            exists = (
                db.query(Course)
                .filter(
                    Course.title == data["title"],
                    Course.instructor_id == instructor.id,
                )
                .first()
            )
            if exists:
                skipped += 1
                continue

            course = Course(instructor_id=instructor.id, **data)
            db.add(course)
            created += 1

        db.commit()
        print(f"[courses] created={created}  skipped={skipped}")
        print("Seed complete.")

    finally:
        db.close()


if __name__ == "__main__":
    run()

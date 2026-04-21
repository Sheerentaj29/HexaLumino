from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine

# Register all models before create_all
import app.models.user        # noqa: F401
import app.models.course      # noqa: F401
import app.models.streak      # noqa: F401
import app.models.certificate # noqa: F401

from app.routers import auth, courses, profile, streaks
from app.routers import certificate

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(courses.router)
app.include_router(profile.router)
app.include_router(streaks.router)
app.include_router(certificate.router)


@app.get("/", tags=["Health"])
def root():
    return {"message": f"Welcome to {settings.app_name} API"}


@app.get("/health", tags=["Health"])
def health():
    return {"status": "ok"}

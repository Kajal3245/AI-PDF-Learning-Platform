from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import app.models.user
import app.models.pdf
import app.models.course
import app.models.progress

from app.api.auth import router as auth_router
from app.api.pdf import router as pdf_router
from app.api.course import router as course_router
from app.api.quiz import router as quiz_router
from app.api.progress import router as progress_router
from app.api.dashboard import router as dashboard_router

from app.database.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="In2Peta PDF Learning Platform")

# ----------------------------
# CORS Configuration
# ----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(pdf_router)
app.include_router(course_router)
app.include_router(quiz_router)
app.include_router(progress_router)
app.include_router(dashboard_router)


@app.get("/")
def home():
    return {
        "message": "In2Peta API Running Successfully"
    }
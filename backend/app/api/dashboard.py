from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.pdf import PDF
from app.models.course import Course
from app.models.progress import Progress

from app.schemas.dashboard_schema import (
    DashboardResponse,
    RecentPDF
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("", response_model=DashboardResponse)
def dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    total_pdfs = db.query(PDF).filter(
        PDF.user_id == current_user.id
    ).count()

    total_courses = db.query(Course).filter(
        Course.user_id == current_user.id
    ).count()

    avg_progress = db.query(
        func.avg(Progress.progress)
    ).filter(
        Progress.user_id == current_user.id
    ).scalar()

    if avg_progress is None:
        avg_progress = 0

    pdfs = db.query(PDF).filter(
        PDF.user_id == current_user.id
    ).all()

    recent = []

    for pdf in pdfs:

        progress = db.query(Progress).filter(
            Progress.user_id == current_user.id,
            Progress.pdf_id == pdf.id
        ).first()

        recent.append(
            RecentPDF(
                id=pdf.id,
                filename=pdf.filename,
                progress=progress.progress if progress else 0
            )
        )

    return DashboardResponse(
        total_pdfs=total_pdfs,
        total_courses=total_courses,
        average_progress=round(avg_progress, 2),
        recent_pdfs=recent
    )
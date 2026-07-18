from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.progress import Progress
from app.models.pdf import PDF
from app.models.user import User
from app.core.security import get_current_user

from app.schemas.progress_schema import ProgressUpdate, ProgressResponse

router = APIRouter(
    prefix="/progress",
    tags=["Progress"]
)


@router.post("/{pdf_id}", response_model=ProgressResponse)
def update_progress(
    pdf_id: int,
    data: ProgressUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    pdf = db.query(PDF).filter(
        PDF.id == pdf_id,
        PDF.user_id == current_user.id
    ).first()

    if not pdf:
        raise HTTPException(
            status_code=404,
            detail="PDF not found"
        )

    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.pdf_id == pdf_id
    ).first()

    if not progress:
        progress = Progress(
            user_id=current_user.id,
            pdf_id=pdf_id
        )
        db.add(progress)

    progress.progress = data.progress

    db.commit()
    db.refresh(progress)

    return progress


@router.get("/{pdf_id}", response_model=ProgressResponse)
def get_progress(
    pdf_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    progress = db.query(Progress).filter(
        Progress.user_id == current_user.id,
        Progress.pdf_id == pdf_id
    ).first()

    if not progress:
        raise HTTPException(
            status_code=404,
            detail="Progress not found"
        )

    return progress
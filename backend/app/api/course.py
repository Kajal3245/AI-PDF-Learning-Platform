from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.pdf import PDF
from app.models.user import User
from app.core.security import get_current_user

from app.schemas.course_schema import CourseResponse

from app.services.pdf_service import extract_text_from_pdf
from app.services.course_service import generate_course

router = APIRouter(
    prefix="/course",
    tags=["Course"]
)


@router.post(
    "/generate/{pdf_id}",
    response_model=CourseResponse
)
def generate_pdf_course(
    pdf_id: int,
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

    try:
        pdf_text = extract_text_from_pdf(pdf.filepath)

        course = generate_course(pdf_text)

        return course

    except Exception as e:
        import traceback
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
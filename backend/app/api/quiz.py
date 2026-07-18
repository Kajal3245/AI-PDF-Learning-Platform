from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.pdf import PDF
from app.models.user import User
from app.core.security import get_current_user

from app.schemas.quiz_schema import QuizResponse
from app.services.pdf_service import extract_text_from_pdf
from app.services.quiz_service import generate_quiz

router = APIRouter(
    prefix="/quiz",
    tags=["Quiz"]
)


@router.post(
    "/generate/{pdf_id}",
    response_model=QuizResponse
)
def generate_pdf_quiz(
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

    pdf_text = extract_text_from_pdf(pdf.filepath)

    quiz = generate_quiz(pdf_text)

    return quiz
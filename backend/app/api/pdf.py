import os
import shutil
import uuid
from app.services.pdf_service import extract_text_from_pdf
from app.services.gemini_service import ask_openrouter
from app.schemas.pdf_schema import PDFResponse
from app.schemas.question_schema import (
    QuestionRequest,
    QuestionResponse
)
from typing import List

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session
from fastapi.responses import FileResponse

from app.core.security import get_current_user
from app.database.database import get_db
from app.models.pdf import PDF
from app.models.user import User
from app.schemas.pdf_schema import PDFResponse

router = APIRouter(
    prefix="/pdf",
    tags=["PDF"]
)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# ----------------------------
# Upload PDF
# ----------------------------
@router.post("/upload")
def upload_pdf(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    unique_filename = f"{uuid.uuid4()}.pdf"

    file_path = os.path.join(
        UPLOAD_FOLDER,
        unique_filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    pdf = PDF(
        filename=file.filename,
        filepath=file_path,
        user_id=current_user.id
    )

    db.add(pdf)
    db.commit()
    db.refresh(pdf)

    return {
        "message": "PDF uploaded successfully",
        "pdf": {
            "id": pdf.id,
            "filename": pdf.filename,
            "filepath": pdf.filepath
        }
    }


# ----------------------------
# Get My PDFs
# ----------------------------
@router.get("/my-pdfs", response_model=List[PDFResponse])
def get_my_pdfs(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    pdfs = db.query(PDF).filter(
        PDF.user_id == current_user.id
    ).all()

    return pdfs
# ----------------------------
# Download PDF
# ----------------------------
@router.get("/download/{pdf_id}")
def download_pdf(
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

    return FileResponse(
        path=pdf.filepath,
        filename=pdf.filename,
        media_type="application/pdf"
    )
# ----------------------------
# Delete PDF
# ----------------------------
@router.delete("/delete/{pdf_id}")
def delete_pdf(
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

    if os.path.exists(pdf.filepath):
        os.remove(pdf.filepath)

    db.delete(pdf)
    db.commit()

    return {
        "message": "PDF deleted successfully"
    }
# ----------------------------
# Extract Text From PDF
# ----------------------------
@router.get("/extract/{pdf_id}")
def extract_pdf_text(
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

    extracted_text = extract_text_from_pdf(pdf.filepath)

    return {
        "pdf_id": pdf.id,
        "filename": pdf.filename,
        "text": extracted_text
    }
# ----------------------------
# Ask Question From PDF
# ----------------------------
@router.post(
    "/ask/{pdf_id}",
    response_model=QuestionResponse
)
def ask_pdf_question(
    pdf_id: int,
    request: QuestionRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    try:

        pdf = db.query(PDF).filter(
            PDF.id == pdf_id,
            PDF.user_id == current_user.id
        ).first()

        if not pdf:
            raise HTTPException(
                status_code=404,
                detail="PDF not found"
            )

        extracted_text = extract_text_from_pdf(pdf.filepath)
        print("✅ PDF text extracted")

        answer = ask_openrouter(
    extracted_text,
    request.question
)
        print("✅ Gemini answered")

        return {
            "answer": answer
        }

    except Exception as e:
        import traceback
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
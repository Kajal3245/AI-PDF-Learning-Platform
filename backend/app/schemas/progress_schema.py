from pydantic import BaseModel, Field


class ProgressUpdate(BaseModel):
    progress: float = Field(..., ge=0, le=100)

class ProgressResponse(BaseModel):
    id: int
    user_id: int
    pdf_id: int
    progress: float

    class Config:
        from_attributes = True
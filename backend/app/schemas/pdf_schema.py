from pydantic import BaseModel


class PDFResponse(BaseModel):
    id: int
    filename: str
    filepath: str
    user_id: int

    class Config:
        from_attributes = True
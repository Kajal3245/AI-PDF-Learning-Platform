from pydantic import BaseModel
from typing import List


class RecentPDF(BaseModel):
    id: int
    filename: str
    progress: float

    class Config:
        from_attributes = True


class DashboardResponse(BaseModel):
    total_pdfs: int
    total_courses: int
    average_progress: float
    recent_pdfs: List[RecentPDF]
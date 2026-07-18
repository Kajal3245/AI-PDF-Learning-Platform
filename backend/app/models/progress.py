from sqlalchemy import Column, Integer, Float, ForeignKey
from sqlalchemy.orm import relationship

from app.database.database import Base


class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))
    pdf_id = Column(Integer, ForeignKey("pdfs.id"))

    progress = Column(Float, default=0)

    user = relationship("User")
    pdf = relationship("PDF")
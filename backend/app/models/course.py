from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship

from app.database.database import Base


class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)
    description = Column(Text)
    estimated_time = Column(String)
    objectives = Column(Text)
    prerequisites = Column(Text)
    difficulty = Column(String)
    table_of_contents = Column(Text)

    pdf_id = Column(
        Integer,
        ForeignKey("pdfs.id"),
        nullable=False
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    owner = relationship("User")
    pdf = relationship("PDF")
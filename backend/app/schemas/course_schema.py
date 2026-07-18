from pydantic import BaseModel


class CourseResponse(BaseModel):
    title: str
    description: str
    estimated_time: str
    objectives: list[str]
    prerequisites: list[str]
    difficulty: str
    table_of_contents: list[str]

    class Config:
        from_attributes = True
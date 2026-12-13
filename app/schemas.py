from datetime import datetime
from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models import Role


class UserCreate(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=150)
    password: str = Field(min_length=6, max_length=64)


class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    role: Role
    group_id: int | None

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class GroupCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)


class GroupOut(BaseModel):
    id: int
    name: str

    model_config = ConfigDict(from_attributes=True)


class UserUpdate(BaseModel):
    role: Role | None = None
    group_id: int | None = None

class AssignmentCreate(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    description: str = Field(min_length=1)
    max_score: int = Field(default=100, ge=1, le=1000)
    deadline: datetime | None = None
    group_id: int


class AssignmentOut(BaseModel):
    id: int
    title: str
    description: str
    max_score: int
    deadline: datetime | None
    group_id: int
    created_by: int

    model_config = ConfigDict(from_attributes=True)


class SubmissionCreate(BaseModel):
    content: str = Field(min_length=1)


class SubmissionOut(BaseModel):
    id: int
    assignment_id: int
    student_id: int
    content: str
    submitted_at: datetime
    score: int | None
    feedback: str | None

    model_config = ConfigDict(from_attributes=True)


class GradeIn(BaseModel):
    score: int = Field(ge=0)
    feedback: str | None = None


class LeaderboardEntry(BaseModel):
    place: int
    student_id: int
    full_name: str
    total_score: int
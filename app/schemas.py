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
from datetime import datetime, timedelta, timezone
import secrets

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_current_user
from app.models import Group, Role, User
from app.schemas import Token, UserOut
from app.security import create_access_token, hash_password, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])

# Временное хранилище кодов сброса пароля в памяти: email -> (code, expires_at)
_RESET_CODES: dict[str, tuple[str, datetime]] = {}


class RegisterIn(BaseModel):
    full_name: str = Field(min_length=2, max_length=150)
    email: EmailStr
    password: str = Field(min_length=6)
    role: Role = Role.student
    group_id: int | None = None


class ForgotPasswordIn(BaseModel):
    email: EmailStr


class ResetPasswordIn(BaseModel):
    email: EmailStr
    code: str = Field(min_length=4, max_length=12)
    new_password: str = Field(min_length=6)


@router.post("/register", response_model=UserOut, status_code=201)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    normalized_email = data.email.strip().lower()
    if db.scalar(select(User).where(func.lower(User.email) == normalized_email)):
        raise HTTPException(status_code=400, detail="Email already registered")

    if data.group_id is not None and db.get(Group, data.group_id) is None:
        raise HTTPException(status_code=404, detail="Group not found")

    is_first_user = db.scalar(select(func.count(User.id))) == 0
    if is_first_user:
        assigned_role = Role.admin
    else:
        assigned_role = Role.teacher if data.role == Role.teacher else Role.student

    user = User(
        email=normalized_email,
        full_name=data.full_name.strip(),
        hashed_password=hash_password(data.password),
        role=assigned_role,
        group_id=data.group_id,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    normalized_email = form.username.strip().lower()
    user = db.scalar(select(User).where(func.lower(User.email) == normalized_email))
    if user is None or not verify_password(form.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    return Token(access_token=create_access_token(user.id))


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(get_current_user)):
    return user


@router.post("/forgot-password")
def forgot_password(data: ForgotPasswordIn, db: Session = Depends(get_db)):
    normalized_email = data.email.strip().lower()
    user = db.scalar(select(User).where(func.lower(User.email) == normalized_email))
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    code = f"{secrets.randbelow(900000) + 100000}"
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=15)
    _RESET_CODES[normalized_email] = (code, expires_at)
    return {"message": "Reset code generated", "dev_code": code}


@router.post("/reset-password")
def reset_password(data: ResetPasswordIn, db: Session = Depends(get_db)):
    normalized_email = data.email.strip().lower()
    entry = _RESET_CODES.get(normalized_email)
    if entry is None:
        raise HTTPException(status_code=400, detail="Invalid or expired code")

    code, expires_at = entry
    if datetime.now(timezone.utc) > expires_at or code != data.code.strip():
        raise HTTPException(status_code=400, detail="Invalid or expired code")

    user = db.scalar(select(User).where(func.lower(User.email) == normalized_email))
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    user.hashed_password = hash_password(data.new_password)
    db.commit()
    _RESET_CODES.pop(normalized_email, None)
    return {"message": "Password updated"}
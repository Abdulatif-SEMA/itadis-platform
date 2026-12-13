from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text, select
from sqlalchemy.orm import Mapped, Session, mapped_column

from app.database import get_db
from app.models import Assignment, Base, Role, User
from app.deps import get_current_user, require_roles
from app.models import Assignment, Role, User

router = APIRouter(tags=["qa"])


class QuestionItem(Base):
    __tablename__ = "assignment_questions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    assignment_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("assignments.id", ondelete="CASCADE"), index=True
    )
    author_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="CASCADE")
    )
    question_text: Mapped[str] = mapped_column(Text, nullable=False)
    answer_text: Mapped[str | None] = mapped_column(Text, nullable=True)
    answered_by_id: Mapped[int | None] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True
    )
    is_best: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )


class QuestionCreate(BaseModel):
    question_text: str = Field(min_length=2, max_length=2000)


class AnswerCreate(BaseModel):
    answer_text: str = Field(min_length=1, max_length=2000)
    is_best: bool = True


class QuestionOut(BaseModel):
    id: int
    assignment_id: int
    author_id: int
    author_name: str
    question_text: str
    answer_text: str | None
    answered_by_id: int | None
    is_best: bool
    created_at: datetime


@router.get("/assignments/{assignment_id}/questions", response_model=list[QuestionOut])
def list_questions(
    assignment_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    assignment = db.get(Assignment, assignment_id)
    if assignment is None:
        raise HTTPException(status_code=404, detail="Assignment not found")
    if user.role == Role.student and user.group_id != assignment.group_id:
        raise HTTPException(status_code=403, detail="Not your group")

    rows = db.execute(
        select(QuestionItem, User.full_name)
        .join(User, User.id == QuestionItem.author_id)
        .where(QuestionItem.assignment_id == assignment_id)
        .order_by(QuestionItem.is_best.desc(), QuestionItem.id.desc())
    ).all()

    return [
        QuestionOut(
            id=q.id,
            assignment_id=q.assignment_id,
            author_id=q.author_id,
            author_name=author_name,
            question_text=q.question_text,
            answer_text=q.answer_text,
            answered_by_id=q.answered_by_id,
            is_best=q.is_best,
            created_at=q.created_at,
        )
        for q, author_name in rows
    ]


@router.post("/assignments/{assignment_id}/questions", response_model=QuestionOut, status_code=201)
def ask_question(
    assignment_id: int,
    data: QuestionCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    assignment = db.get(Assignment, assignment_id)
    if assignment is None:
        raise HTTPException(status_code=404, detail="Assignment not found")
    if user.role == Role.student and user.group_id != assignment.group_id:
        raise HTTPException(status_code=403, detail="Not your group")

    item = QuestionItem(
        assignment_id=assignment_id,
        author_id=user.id,
        question_text=data.question_text.strip(),
    )
    db.add(item)
    db.commit()
    db.refresh(item)

    return QuestionOut(
        id=item.id,
        assignment_id=item.assignment_id,
        author_id=item.author_id,
        author_name=user.full_name,
        question_text=item.question_text,
        answer_text=item.answer_text,
        answered_by_id=item.answered_by_id,
        is_best=item.is_best,
        created_at=item.created_at,
    )


@router.post("/questions/{question_id}/answer", response_model=QuestionOut)
def answer_question(
    question_id: int,
    data: AnswerCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.admin, Role.teacher)),
):
    item = db.get(QuestionItem, question_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Question not found")

    item.answer_text = data.answer_text.strip()
    item.answered_by_id = user.id
    item.is_best = data.is_best
    db.commit()
    db.refresh(item)

    author = db.get(User, item.author_id)
    return QuestionOut(
        id=item.id,
        assignment_id=item.assignment_id,
        author_id=item.author_id,
        author_name=author.full_name if author else f"User #{item.author_id}",
        question_text=item.question_text,
        answer_text=item.answer_text,
        answered_by_id=item.answered_by_id,
        is_best=item.is_best,
        created_at=item.created_at,
    )
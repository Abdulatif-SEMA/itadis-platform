from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_current_user
from app.models import Assignment, Submission, User

router = APIRouter(tags=["portfolio"])


class PortfolioItem(BaseModel):
    assignment_id: int
    assignment_title: str
    max_score: int
    score: int | None
    feedback: str | None
    submitted_at: str


class PortfolioOut(BaseModel):
    student_id: int
    full_name: str
    email: str
    role: str
    group_id: int | None
    total_submissions: int
    graded_count: int
    total_score: int
    total_max_score: int
    average_percentage: float
    items: list[PortfolioItem]


@router.get("/me/portfolio", response_model=PortfolioOut)
def my_portfolio(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    rows = db.execute(
        select(Submission, Assignment)
        .join(Assignment, Assignment.id == Submission.assignment_id)
        .where(Submission.student_id == user.id)
        .order_by(Submission.id.desc())
    ).all()

    items: list[PortfolioItem] = []
    graded_scores: list[int] = []
    graded_maxes: list[int] = []
    total_score = 0

    for sub, assign in rows:
        if sub.score is not None:
            graded_scores.append(sub.score)
            graded_maxes.append(assign.max_score)
            total_score += sub.score

        items.append(
            PortfolioItem(
                assignment_id=assign.id,
                assignment_title=assign.title,
                max_score=assign.max_score,
                score=sub.score,
                feedback=sub.feedback,
                submitted_at=sub.submitted_at.isoformat(),
            )
        )

    total_max = sum(graded_maxes)
    avg_pct = round((sum(graded_scores) / total_max) * 100, 1) if total_max > 0 else 0.0

    return PortfolioOut(
        student_id=user.id,
        full_name=user.full_name,
        email=user.email,
        role=user.role.value if hasattr(user.role, "value") else str(user.role),
        group_id=user.group_id,
        total_submissions=len(items),
        graded_count=len(graded_scores),
        total_score=total_score,
        total_max_score=total_max,
        average_percentage=avg_pct,
        items=items,
    )
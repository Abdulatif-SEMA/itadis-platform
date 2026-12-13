from datetime import datetime, timezone
import re

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import desc, func, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_current_user, require_roles
from app.models import Assignment, Group, Role, Submission, User, utcnow
from app.schemas import (
    AssignmentCreate,
    AssignmentOut,
    GradeIn,
    LeaderboardEntry,
    SubmissionCreate,
    SubmissionOut,
)

router = APIRouter(tags=["assignments"])


class SimilarityPair(BaseModel):
    submission_a_id: int
    student_a_id: int
    submission_b_id: int
    student_b_id: int
    similarity: int


class SimilarityReportOut(BaseModel):
    assignment_id: int
    threshold: int
    pairs: list[SimilarityPair]
    max_by_submission: dict[int, int]


def _ensure_teacher_group(user: User, group_id: int) -> None:
    if user.role == Role.teacher:
        if user.group_id is None:
            raise HTTPException(status_code=403, detail="Teacher has no assigned group")
        if user.group_id != group_id:
            raise HTTPException(status_code=403, detail="Access denied for another group")


def _tokenize_for_similarity(text: str) -> set[str]:
    cleaned = re.sub(r"[^a-zA-Zа-яА-ЯёЁөӨүҮңҢ0-9_]+", " ", text.lower()).strip()
    tokens = [tok for tok in cleaned.split() if len(tok) > 1]
    if not tokens:
        return set(cleaned.split())
    ngrams = {f"{tokens[i]}_{tokens[i + 1]}" for i in range(len(tokens) - 1)}
    return set(tokens) | ngrams


def _jaccard_percent(a: str, b: str) -> int:
    set_a = _tokenize_for_similarity(a)
    set_b = _tokenize_for_similarity(b)
    if not set_a or not set_b:
        return 100 if a.strip() == b.strip() else 0
    union = set_a | set_b
    if not union:
        return 0
    return round(len(set_a & set_b) / len(union) * 100)


@router.post("/assignments", response_model=AssignmentOut, status_code=201)
def create_assignment(
    data: AssignmentCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.admin, Role.teacher)),
):
    if db.get(Group, data.group_id) is None:
        raise HTTPException(status_code=404, detail="Group not found")
    _ensure_teacher_group(user, data.group_id)

    assignment = Assignment(**data.model_dump(), created_by=user.id)
    db.add(assignment)
    db.commit()
    db.refresh(assignment)
    return assignment


@router.get("/assignments", response_model=list[AssignmentOut])
def list_assignments(
    group_id: int | None = None,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    query = select(Assignment).order_by(Assignment.id.desc())
    if user.role == Role.student:
        if user.group_id is None:
            return []
        query = query.where(Assignment.group_id == user.group_id)
    elif user.role == Role.teacher:
        if user.group_id is None:
            return []
        query = query.where(Assignment.group_id == user.group_id)
    elif group_id is not None:
        query = query.where(Assignment.group_id == group_id)
    return db.scalars(query).all()


@router.post("/assignments/{assignment_id}/submit", response_model=SubmissionOut)
def submit_assignment(
    assignment_id: int,
    data: SubmissionCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.student)),
):
    assignment = db.get(Assignment, assignment_id)
    if assignment is None:
        raise HTTPException(status_code=404, detail="Assignment not found")
    if user.group_id != assignment.group_id:
        raise HTTPException(status_code=403, detail="Assignment is for another group")
    if assignment.deadline and datetime.now(timezone.utc) > assignment.deadline:
        raise HTTPException(status_code=400, detail="Deadline has passed")

    submission = db.scalar(
        select(Submission).where(
            Submission.assignment_id == assignment_id,
            Submission.student_id == user.id,
        )
    )
    if submission is None:
        submission = Submission(
            assignment_id=assignment_id, student_id=user.id, content=data.content
        )
        db.add(submission)
    else:
        if submission.score is not None:
            raise HTTPException(status_code=400, detail="Already graded")
        submission.content = data.content
        submission.submitted_at = utcnow()

    db.commit()
    db.refresh(submission)
    return submission


@router.get(
    "/assignments/{assignment_id}/submissions", response_model=list[SubmissionOut]
)
def list_submissions(
    assignment_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.admin, Role.teacher)),
):
    assignment = db.get(Assignment, assignment_id)
    if assignment is None:
        raise HTTPException(status_code=404, detail="Assignment not found")
    _ensure_teacher_group(user, assignment.group_id)

    return db.scalars(
        select(Submission).where(Submission.assignment_id == assignment_id)
    ).all()


@router.patch("/submissions/{submission_id}/grade", response_model=SubmissionOut)
def grade_submission(
    submission_id: int,
    data: GradeIn,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.admin, Role.teacher)),
):
    submission = db.get(Submission, submission_id)
    if submission is None:
        raise HTTPException(status_code=404, detail="Submission not found")
    _ensure_teacher_group(user, submission.assignment.group_id)

    if data.score > submission.assignment.max_score:
        raise HTTPException(
            status_code=400,
            detail=f"Score cannot exceed {submission.assignment.max_score}",
        )
    submission.score = data.score
    submission.feedback = data.feedback
    db.commit()
    db.refresh(submission)
    return submission


@router.get(
    "/assignments/{assignment_id}/similarity", response_model=SimilarityReportOut
)
def check_submissions_similarity(
    assignment_id: int,
    threshold: int = 65,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.admin, Role.teacher)),
):
    assignment = db.get(Assignment, assignment_id)
    if assignment is None:
        raise HTTPException(status_code=404, detail="Assignment not found")
    _ensure_teacher_group(user, assignment.group_id)

    subs = db.scalars(
        select(Submission)
        .where(Submission.assignment_id == assignment_id)
        .order_by(Submission.id.asc())
    ).all()

    pairs: list[SimilarityPair] = []
    max_by_sub: dict[int, int] = {s.id: 0 for s in subs}

    for i in range(len(subs)):
        for j in range(i + 1, len(subs)):
            s1, s2 = subs[i], subs[j]
            score = _jaccard_percent(s1.content or "", s2.content or "")
            if score > max_by_sub[s1.id]:
                max_by_sub[s1.id] = score
            if score > max_by_sub[s2.id]:
                max_by_sub[s2.id] = score
            if score >= threshold:
                pairs.append(
                    SimilarityPair(
                        submission_a_id=s1.id,
                        student_a_id=s1.student_id,
                        submission_b_id=s2.id,
                        student_b_id=s2.student_id,
                        similarity=score,
                    )
                )

    pairs.sort(key=lambda p: p.similarity, reverse=True)
    return SimilarityReportOut(
        assignment_id=assignment_id,
        threshold=threshold,
        pairs=pairs,
        max_by_submission=max_by_sub,
    )


@router.get("/groups/{group_id}/leaderboard", response_model=list[LeaderboardEntry])
def leaderboard(
    group_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if user.role in (Role.student, Role.teacher) and user.group_id != group_id:
        raise HTTPException(status_code=403, detail="Not your group")
    if db.get(Group, group_id) is None:
        raise HTTPException(status_code=404, detail="Group not found")

    total = func.coalesce(func.sum(Submission.score), 0).label("total")
    rows = db.execute(
        select(User.id, User.full_name, total)
        .select_from(User)
        .outerjoin(Submission, Submission.student_id == User.id)
        .where(User.group_id == group_id, User.role == Role.student)
        .group_by(User.id)
        .order_by(desc("total"), User.full_name)
    ).all()

    return [
        LeaderboardEntry(place=i, student_id=r.id, full_name=r.full_name, total_score=r.total)
        for i, r in enumerate(rows, start=1)
    ]
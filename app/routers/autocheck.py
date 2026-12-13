import re
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_current_user
from app.models import Assignment, Submission, User

router = APIRouter(tags=["autocheck"])


class CheckItem(BaseModel):
    key: str
    passed: bool
    detail: str


class AutoCheckOut(BaseModel):
    submission_id: int
    assignment_id: int
    passed_count: int
    total_count: int
    score_hint: int
    checks: list[CheckItem]


def _extract_keywords(description: str) -> list[str]:
    # Берём значимые слова и технические токены из описания задания
    tokens = re.findall(r"[a-zA-Zа-яА-ЯёЁөӨүҮңҢ_]{4,}", description.lower())
    stop = {
        "задание", "нужно", "сделать", "должен", "должна", "должны", "работа",
        "результат", "ссылка", "проект", "курс", "условие", "условия", "тест",
        "тапшырма", "керек", "иш", "шарт", "assign", "assignment", "create",
    }
    seen: list[str] = []
    for tok in tokens:
        if tok not in stop and tok not in seen:
            seen.append(tok)
        if len(seen) >= 4:
            break
    return seen


@router.get("/submissions/{submission_id}/autocheck", response_model=AutoCheckOut)
def run_autocheck(
    submission_id: int,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    sub = db.get(Submission, submission_id)
    if sub is None:
        raise HTTPException(status_code=404, detail="Submission not found")

    assignment = db.get(Assignment, sub.assignment_id)
    if assignment is None:
        raise HTTPException(status_code=404, detail="Assignment not found")

    content = (sub.content or "").strip()
    lower_content = content.lower()
    checks: list[CheckItem] = []

    has_min_len = len(content) >= 12
    checks.append(
        CheckItem(
            key="min_length",
            passed=has_min_len,
            detail=f"Length: {len(content)} chars (min 12)",
        )
    )

    has_url = bool(re.search(r"https?://\S+", content))
    checks.append(
        CheckItem(
            key="has_link",
            passed=has_url,
            detail="Contains http(s) link (e.g. GitHub/demo)" if has_url else "No http(s) link found",
        )
    )

    keywords = _extract_keywords(assignment.description or "")
    if keywords:
        matched = [kw for kw in keywords if kw in lower_content]
        kw_passed = len(matched) >= max(1, len(keywords) // 2)
        checks.append(
            CheckItem(
                key="keywords",
                passed=kw_passed,
                detail=f"Matched keywords: {', '.join(matched) if matched else 'none'} (of {', '.join(keywords)})",
            )
        )

    passed_count = sum(1 for c in checks if c.passed)
    total_count = len(checks)
    score_hint = round((passed_count / total_count) * assignment.max_score) if total_count else 0

    return AutoCheckOut(
        submission_id=sub.id,
        assignment_id=assignment.id,
        passed_count=passed_count,
        total_count=total_count,
        score_hint=score_hint,
        checks=checks,
    )
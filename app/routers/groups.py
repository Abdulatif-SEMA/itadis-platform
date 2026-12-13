from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import get_current_user, require_roles
from app.models import Group, Role, User
from app.schemas import GroupCreate, GroupOut

router = APIRouter(prefix="/groups", tags=["groups"])


@router.post("", response_model=GroupOut, status_code=201)
def create_group(
    data: GroupCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(Role.admin)),
):
    clean_name = data.name.strip()
    if not clean_name:
        raise HTTPException(status_code=400, detail="Group name cannot be empty")
    existing = db.scalar(select(Group).where(Group.name == clean_name))
    if existing:
        raise HTTPException(status_code=400, detail="Group already exists")

    group = Group(name=clean_name)
    db.add(group)
    db.commit()
    db.refresh(group)
    return group


@router.get("", response_model=list[GroupOut])
def list_groups(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if user.role == Role.teacher and user.group_id is not None:
        return db.scalars(select(Group).where(Group.id == user.group_id)).all()
    return db.scalars(select(Group).order_by(Group.id)).all()
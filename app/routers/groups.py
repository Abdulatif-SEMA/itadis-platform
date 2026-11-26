from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import require_roles
from app.models import Group, Role, User
from app.schemas import GroupCreate, GroupOut

router = APIRouter(prefix="/groups", tags=["groups"])


@router.post("", response_model=GroupOut, status_code=201)
def create_group(
    data: GroupCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(Role.admin)),
):
    if db.scalar(select(Group).where(Group.name == data.name)):
        raise HTTPException(status_code=400, detail="Group already exists")
    group = Group(name=data.name)
    db.add(group)
    db.commit()
    db.refresh(group)
    return group


@router.get("", response_model=list[GroupOut])
def list_groups(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(Role.admin, Role.teacher)),
):
    return db.scalars(select(Group).order_by(Group.name)).all()
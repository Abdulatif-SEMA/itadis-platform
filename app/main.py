from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.database import engine
from app.models import Base
from app.routers import assignments, auth, autocheck, groups, portfolio, qa, users

Base.metadata.create_all(bind=engine)

app = FastAPI(title="ItAdis Platform")

app.include_router(auth.router)
app.include_router(groups.router)
app.include_router(users.router)
app.include_router(assignments.router)
app.include_router(qa.router)
app.include_router(portfolio.router)
app.include_router(autocheck.router)

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

if FRONTEND_DIR.exists():
    app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")


@app.get("/")
def root():
    index_file = FRONTEND_DIR / "index.html"
    if index_file.exists():
        return FileResponse(index_file)
    return {"status": "ok"}
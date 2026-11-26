from fastapi import FastAPI

from app.routers import auth, groups, users

app = FastAPI(title="ItAdis Platform")
app.include_router(auth.router)
app.include_router(groups.router)
app.include_router(users.router)


@app.get("/")
def root():
    return {"status": "ok"}
from fastapi import FastAPI

app = FastAPI(title="ItAdis Platform")


@app.get("/")
def root():
    return {"status": "ok"}
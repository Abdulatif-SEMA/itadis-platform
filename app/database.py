from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.config import settings

# engine - само подключение к PostgreSQL
engine = create_engine(settings.DATABASE_URL)

# SessionLocal - фабрика сессий (одна сессия = один "разговор" с базой)
SessionLocal = sessionmaker(bind=engine, autoflush=False)


def get_db():
    """Выдаёт сессию эндпоинту и закрывает её после ответа."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
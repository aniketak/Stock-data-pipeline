"""Quick helper to create DB tables without migrations. Use only for dev/test.
Edit `backend/config.py` DATABASE_URL before running.
"""
from .database import ENGINE
from .models import Base


def create_all():
    print("Creating database tables...")
    Base.metadata.create_all(bind=ENGINE)
    print("Done")


if __name__ == "__main__":
    create_all()

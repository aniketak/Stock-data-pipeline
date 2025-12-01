from sqlalchemy.orm import Session
from . import models, schemas
from passlib.context import CryptContext
from typing import List

# Use Argon2 for password hashing (no 72-byte limitation like bcrypt)
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")


def get_password_hash(password: str) -> str:
    """Hash password using Argon2 via passlib CryptContext.

    Argon2 does not have the 72-byte truncation limitation of bcrypt, so we
    can safely hash longer passwords. We still coerce to str to avoid type
    errors.
    """
    if password is None:
        password = ""
    return pwd_context.hash(str(password))


def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()


def create_user(db: Session, user_in: schemas.UserCreate):
    # check existing
    existing = get_user_by_email(db, user_in.email)
    if existing:
        raise ValueError("User with that email already exists")

    hashed = get_password_hash(user_in.password)
    user = models.User(email=user_in.email, full_name=user_in.full_name, hashed_password=hashed)
    # handle roles: create if not exists
    roles_objs = []
    if user_in.roles:
        for rname in user_in.roles:
            r = db.query(models.Role).filter(models.Role.name == rname).first()
            if not r:
                r = models.Role(name=rname)
                db.add(r)
                db.flush()
            roles_objs.append(r)
    user.roles = roles_objs

    db.add(user)
    db.commit()
    db.refresh(user)
    return user

from pydantic import BaseModel, EmailStr, constr, validator
from typing import List, Optional


class UserCreate(BaseModel):
    email: EmailStr
    password: constr(min_length=8)
    confirm_password: str
    full_name: Optional[str] = None
    roles: Optional[List[str]] = None

    @validator("confirm_password")
    def passwords_match(cls, v, values, **kwargs):
        if "password" in values and v != values["password"]:
            raise ValueError("passwords do not match")
        return v


class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str]

    class Config:
        orm_mode = True

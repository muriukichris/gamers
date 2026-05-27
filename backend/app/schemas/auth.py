from pydantic import BaseModel, EmailStr, Field
from typing import Literal


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    full_name: str
    role: Literal["admin", "user"] = "user"


class UserRead(BaseModel):
    id: str
    email: EmailStr
    full_name: str
    role: Literal["admin", "user"]

    class Config:
        orm_mode = True


class Token(BaseModel):
    access_token: str
    token_type: str

from pydantic import BaseModel, EmailStr, Field


class User(BaseModel):
    id: str
    username: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    email: str
    username: str

from fastapi import HTTPException

from app.storage.storage_layer import storage_create_user, storage_get_user
from app.models.user_model import User, UserResponse
from app.storage.storage_models.user_store_singleton import user_store_singleton

from argon2 import PasswordHasher

ph = PasswordHasher()


def register_user(email: str, username: str, password: str):
    # using email as ID (simple for now)
    user_id = email

    existing_user = storage_get_user(user_id)
    if existing_user:
        raise HTTPException(status_code=400, detail="User already exist")

    hashed_password = ph.hash(password)
    user = User(id=user_id, email=email, username=username, password=hashed_password)

    storage_create_user(user)

    return {"message": "User registered", "user": UserResponse(**user.model_dump())}


def login_user(email: str, password: str):
    user: User = storage_get_user(email)

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    try:
        ph.verify(user.password, password)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid password")

    return {"message": "Login successful", "user": UserResponse(**user.model_dump())}

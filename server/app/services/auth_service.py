from fastapi import HTTPException

from app.storage.storage_layer import storage_create_user, storage_get_user
from app.models.user_model import User, UserResponse
from app.storage.storage_models.user_store_singleton import user_store_singleton


def register_user(email: str, username: str, password: str):
    # using email as ID (simple for now)
    user_id = email

    existing_user = storage_get_user(user_id)
    if existing_user:
        raise HTTPException(status_code=400, detail="User already exist")

    user = User(id=user_id, email=email, username=username, password=password)

    storage_create_user(user)
    print("ELISA1 user_store_singleton", user_store_singleton.list_users())

    return {"message": "User registered", "user": UserResponse(**user.model_dump())}


def login_user(email: str, password: str):
    user: User = storage_get_user(email)

    print("ELISA2 user_store_singleton", user_store_singleton.list_users())

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.password != password:
        raise HTTPException(status_code=401, detail="Invalid password")

    return {"message": "Login successful", "user": UserResponse(**user.model_dump())}

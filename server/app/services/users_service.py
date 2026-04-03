from fastapi import HTTPException

from app.storage.storage_layer import (
    storage_create_user,
    storage_get_user,
    storage_delete_user,
    storage_get_pets_by_owner,
)
from app.models.user_model import User


def create_user(user: User):
    return storage_create_user(user)


def get_user(user_id: str):
    return storage_get_user(user_id)


def delete_user(user_id: str):
    return storage_delete_user(user_id)


def get_user_pets(user_id: str):
    print("ELISA userId", user_id)
    user: User = storage_get_user(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    print("ELISA user found")
    pets = storage_get_pets_by_owner(user_id)
    print("ELISA pets by owner", pets)
    return pets

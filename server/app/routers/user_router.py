from app.controllers.user_controller import (
    get_user_controller,
    get_user_pets_controller,
)
from fastapi import APIRouter

router = APIRouter()


@router.get("/users/{user_id}")
def get_user(user_id: str):
    return get_user_controller(user_id)


@router.get("/users/{user_id}/pets")
def get_user_pets(user_id: str):
    print("ELISA user_id in router", user_id)
    return get_user_pets_controller(user_id)

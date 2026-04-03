from fastapi import APIRouter
from app.controllers.pet_controller import (
    list_pets_controller,
    get_pet_controller,
    adopt_pet_controller,
)

router = APIRouter(prefix="/pets", tags=["Pets"])


# GET /pets
@router.get("/")
def list_pets():
    return list_pets_controller()


# GET /pets/{petId}
@router.get("/{pet_id}")
def get_pet(pet_id: str):
    return get_pet_controller(pet_id)


# POST /pets/{petId}/adopt
@router.post("/{user_id}/{pet_id}/adopt")
def adopt_pet(pet_id: str, user_id: str):
    """
    user_id can come from:
    - query param (?user_id=1)
    - or later from auth (JWT)
    """
    return adopt_pet_controller(pet_id, user_id)

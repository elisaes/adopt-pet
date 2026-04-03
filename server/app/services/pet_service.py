from fastapi import HTTPException

from app.storage.storage_layer import (
    storage_get_all_pets,
    storage_get_pet,
    storage_add_pet,
    storage_delete_pet,
    storage_adopt_pet,
    storage_set_pet_adopted,
)
from app.models.pet_model import Pet


def list_pets():
    return storage_get_all_pets()


def get_pet(pet_id: str):
    return storage_get_pet(pet_id)


def add_pet(pet: Pet):
    return storage_add_pet(pet)


def delete_pet(pet_id: str):
    return storage_delete_pet(pet_id)


def adopt_pet(pet_id: str, user_id: str):
    print("ELISA pet_id in petService adopt_pet", pet_id)
    print("ELISA user_id in petService adopt_pet", user_id)
    pet = storage_get_pet(pet_id)
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    if pet.adopted:
        raise HTTPException(status_code=400, detail="Pet already has an owner")
    storage_adopt_pet(user_id, pet)
    storage_set_pet_adopted(pet_id)
    return {"message": "Pet adopted successfully"}

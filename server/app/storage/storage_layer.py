from app.models.pet_model import Pet
from app.models.user_model import User
from app.storage.storage_models.user_pet_map_singleton import user_pet_map_singleton
from app.storage.storage_models.pet_store_singleton import pet_store_singleton
from app.storage.storage_models.user_store_singleton import user_store_singleton


# USER
def storage_create_user(user: User):
    return user_store_singleton.add_user(user)


def storage_get_user(user_id: str):
    return user_store_singleton.get_user(user_id)


def storage_delete_user(user_id: str):
    return user_store_singleton.delete_user(user_id)


# PET
def storage_get_all_pets():
    return pet_store_singleton.list_pets()


def storage_delete_pet(pet_id: str):
    return pet_store_singleton.delete_pet(pet_id)


def storage_get_pet(pet_id: str):
    return pet_store_singleton.get_pet(pet_id)


def storage_add_pet(pet: Pet):
    return pet_store_singleton.add_pet(pet)


def storage_get_pets_by_owner(user_id: str):
    return user_pet_map_singleton.get_pets(user_id)


def storage_adopt_pet(user_id: str, pet: Pet):
    print("ELISA pet in adoptPet storage:", pet)
    print("ELISA user_id in adoptPet storage:", user_id)
    return user_pet_map_singleton.adopt_pet(user_id, pet)


def storage_set_pet_adopted(pet_id: str):
    return pet_store_singleton.set_pet_as_adopted(pet_id)

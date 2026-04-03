from app.services.pet_service import list_pets, get_pet, adopt_pet


def list_pets_controller():
    return list_pets()


def get_pet_controller(pet_id: str):
    return get_pet(pet_id)


def adopt_pet_controller(pet_id: str, user_id: str):
    return adopt_pet(pet_id, user_id)

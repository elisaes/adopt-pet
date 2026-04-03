from app.models.pet_model import Pet
from app.storage.storage_models.pet_store_singleton import pet_store_singleton


def load_database(pets_data):
    for p in pets_data:
        pet = Pet(**p)
        pet_store_singleton.add_pet(pet)

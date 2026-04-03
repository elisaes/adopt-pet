from typing import Dict, List
from app.models.pet_model import Pet


class PetStore:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.pets: Dict[str, Pet] = {}  # pet_id -> Pet
        return cls._instance

    def add_pet(self, pet: Pet):
        """Add a new pet or overwrite existing one with same ID"""
        self.pets[pet.id] = pet

    def get_pet(self, pet_id: str) -> Pet | None:
        """Retrieve a pet by its ID"""
        return self.pets.get(pet_id)

    def delete_pet(self, pet_id: str) -> bool:
        """Delete a pet by ID. Returns True if deleted, False if not found"""
        if pet_id in self.pets:
            del self.pets[pet_id]
            return True
        return False

    def list_pets(self) -> List[Pet]:
        """Return a list of all pets"""
        return list(self.pets.values())

    def set_pet_as_adopted(self, pet_id: str) -> Pet | None:
        pet = self.pets.get(pet_id)
        if not pet:
            return None
        pet.adopted = True

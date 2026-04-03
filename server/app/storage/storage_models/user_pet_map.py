from app.models.pet_model import Pet


class UserPetMap:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.user_pets = {}  # <-- dict acts like a JS Map
        return cls._instance

    #adopt a pet
    def adopt_pet(self, user_id: str, pet: Pet):
        self.user_pets.setdefault(user_id, []).append(pet)

    def get_pets(self, user_id: str):
        return self.user_pets.get(user_id, [])

    def delete_pet(self, user_id: str, pet_id: str) -> bool:
        """
        Deletes a pet from a user by pet_id.
        Returns True if deleted, False if not found.
        """
        pets = self.user_pets.get(user_id)
        if not pets:
            return False
        for i, pet in enumerate(pets):
            if pet.id == pet_id:
                del pets[i]
                return True
        return False

    def delete_all_pets_for_user(self, user_id: str):
        """Remove all pets for a user (e.g., when user is deleted)"""
        self.user_pets.pop(user_id, None)

from typing import Dict
from app.models.user_model import User


class UserStore:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.users: Dict[str, User] = {}
        return cls._instance

    def add_user(self, user: User):
        self.users[user.id] = user

    def get_user(self, user_id: str):
        return self.users.get(user_id)

    def delete_user(self, user_id: str) -> bool:
        """
        Deletes a user by ID.
        Returns True if deleted, False if not found.
        """
        if user_id in self.users:
            del self.users[user_id]
            return True
        return False

    def list_users(self):
        return list(self.users.values())

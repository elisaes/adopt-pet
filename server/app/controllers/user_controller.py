from app.services.users_service import get_user, get_user_pets


def get_user_controller(user_id: str):
    return get_user(user_id)


def get_user_pets_controller(user_id: str):
    return get_user_pets(user_id)
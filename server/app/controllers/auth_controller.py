from app.models.auth_model import LoginRequest, RegisterRequest
from app.services.auth_service import register_user, login_user


def register_controller(req: RegisterRequest):
    return register_user(req.email, req.username, req.password)


def login_controller(req: LoginRequest):
    return login_user(req.email, req.password)

from fastapi import APIRouter
from app.controllers.auth_controller import (
    register_controller,
    login_controller
)
from app.models.auth_model import LoginRequest, RegisterRequest

router = APIRouter(prefix="/auth", tags=["Auth"])


# POST /auth/register
@router.post("/register")
def register(req:RegisterRequest):
    return register_controller(req)


# POST /auth/login
@router.post("/login")
def login(req: LoginRequest):
    return login_controller(req)
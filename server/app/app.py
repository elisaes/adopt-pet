from fastapi import FastAPI
from contextlib import asynccontextmanager
from pathlib import Path
import json

from app.middlewares.corsMiddleware import allow_cors
from app.routers.pet_router import router as pet_router
from app.routers.user_router import router as user_router
from app.routers.auth_router import router as auth_router
from app.storage.db.load_db import load_database

origins = [
    "http://localhost:5173",
]


# --- lifespan handler ---
@asynccontextmanager
async def lifespan(app: FastAPI):
    with open("app/storage/db/pets.json") as f:
        pets_data = json.load(f)
    load_database(pets_data)
    print(f"Loaded {len(pets_data)} pets into singleton")
    yield  # must yield control to FastAPI
    print("Shutting down server...")


# --- create FastAPI instance with lifespan ---
app = FastAPI(lifespan=lifespan)

# --- middlewares---

allow_cors(app, origins)

# --- include routers ---
app.include_router(pet_router)
app.include_router(user_router)
app.include_router(auth_router)


# --- serve static files ---
from fastapi.staticfiles import StaticFiles

app.mount(
    "/static", StaticFiles(directory=Path(__file__).parent / "static"), name="static"
)

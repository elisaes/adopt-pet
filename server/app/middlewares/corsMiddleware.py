from typing import List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


def allow_cors(app: FastAPI, origins: List[str]):
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

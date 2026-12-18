# Muatkan tetapan daripada fail .env untuk Mudah RPH.
import os
from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv()


def required(name: str, legacy: str | None = None) -> str:
    value = os.getenv(name) or (os.getenv(legacy) if legacy else None)
    if not value:
        raise HTTPException(503, f"Tetapan server tiada: {name}")
    return value


ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGIN",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
]

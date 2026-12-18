# Pengesahan pengguna (Guru) menggunakan Supabase Auth & Bearer token.
from typing import Annotated
from uuid import UUID
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel
from supabase import create_client
from config import required

bearer = HTTPBearer(auto_error=False)


class Credentials(BaseModel):
    email: str
    password: str


def public_client():
    return create_client(
        required("SUPABASE_URL"),
        required("SUPABASE_PUBLISHABLE_KEY", "SUPABASE_ANON_KEY"),
    )


def authed_client(token: str):
    client = public_client()
    client.postgrest.auth(token)
    return client


def current_teacher(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
) -> dict:
    if credentials is None:
        raise HTTPException(401, "Sila log masuk sebagai guru dahulu")
    try:
        user = public_client().auth.get_user(credentials.credentials).user
        return {"teacher_id": UUID(str(user.id)), "token": credentials.credentials}
    except Exception as error:
        raise HTTPException(401, "Sesi tidak sah atau telah tamat") from error


def signup(payload: Credentials):
    try:
        result = public_client().auth.sign_up(payload.model_dump())
        return {
            "user_id": str(result.user.id),
            "confirmation_required": result.session is None,
        }
    except Exception as error:
        raise HTTPException(400, "Pendaftaran gagal; semak email dan kata laluan") from error


def login(payload: Credentials):
    try:
        result = public_client().auth.sign_in_with_password(payload.model_dump())
        if result.session is None:
            raise ValueError("No session")
        return {
            "access_token": result.session.access_token,
            "email": result.user.email,
        }
    except Exception as error:
        raise HTTPException(401, "Email atau kata laluan salah") from error

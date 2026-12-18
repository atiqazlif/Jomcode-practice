# Run from workbooks/chapter16:
#   python3 -m uvicorn workbook:app --reload --port 8000
import os
from typing import Annotated
from uuid import UUID
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel
from supabase import create_client

load_dotenv()
app = FastAPI(title="Chapter 16 authentication lab")
bearer = HTTPBearer(auto_error=False)


def client():
    return create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_PUBLISHABLE_KEY"],
    )


class Credentials(BaseModel):
    email: str
    password: str


# === Worked Example 1: Register a practice account ===
@app.post("/signup")
def signup(payload: Credentials):
    try:
        result = client().auth.sign_up(payload.model_dump())
        return {
            "user_id": str(result.user.id),
            "confirmation_required": result.session is None,
        }
    except Exception as error:
        raise HTTPException(400, "Signup failed; inspect Supabase settings") from error


# === Worked Example 2: Sign in and receive a token ===
@app.post("/login")
def login(payload: Credentials):
    try:
        session = client().auth.sign_in_with_password(payload.model_dump()).session
        if session is None:
            raise ValueError("No session")
        return {"access_token": session.access_token}
    except Exception as error:
        raise HTTPException(401, "Sign in failed") from error


# === Worked Example 3: Verify the bearer token ===
def current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
):
    if credentials is None:
        raise HTTPException(401, "Sign in to continue")
    try:
        user = client().auth.get_user(credentials.credentials).user
        return UUID(str(user.id))
    except Exception as error:
        raise HTTPException(401, "Invalid or expired session") from error


# === Worked Example 4: Ownership check ===
@app.get("/owned/{author_id}")
def owned(author_id: UUID, user_id: UUID = Depends(current_user)):
    if user_id != author_id:
        raise HTTPException(403, "You can only edit your own posts")
    return {"allowed": True}


# === Exercise 1: Identity endpoint ===
@app.get("/me")
def me(user_id: UUID = Depends(current_user)):
    return {"user_id": str(user_id)}


# === Exercise 2: Permission decision (pure function) ===
def can_edit_post(user_id: str | None, author_id: str) -> bool:
    if user_id is None:
        return False
    return user_id == author_id


if __name__ == "__main__":
    assert not can_edit_post(None, "user-1")
    assert can_edit_post("user-1", "user-1")
    assert not can_edit_post("user-2", "user-1")
    print("Exercise 2 permission checks passed")

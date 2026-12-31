# Aplikasi utama FastAPI untuk Mudah RPH.
# Jalankan: .venv/bin/python -m uvicorn main:app --reload --port 8000
from fastapi import Depends, FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from auth import current_teacher, login, signup
from config import ORIGINS
import rph

app = FastAPI(
    title="Mudah RPH API",
    version="1.0.0",
    description="REST API Pengurusan Rancangan Pengajaran Harian (RPH) Guru dengan Supabase Auth dan Row Level Security.",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


class RphInput(BaseModel):
    tarikh: str
    masa: str = ""
    subjek: str
    kelas: str
    tajuk: str
    objektif: str
    aktiviti: str
    refleksi: str = ""
    status: str = "Draf"


@app.get("/health")
def health():
    return {"ok": True}


app.post("/signup")(signup)
app.post("/login")(login)


@app.get("/rph")
def list_teacher_rph(session: dict = Depends(current_teacher)):
    return rph.list_rph(session["teacher_id"], session["token"])


@app.post("/rph", status_code=201)
def create_teacher_rph(
    payload: RphInput,
    session: dict = Depends(current_teacher),
):
    return rph.create_rph(session["teacher_id"], session["token"], payload.model_dump())


@app.put("/rph/{rph_id}")
def update_teacher_rph(
    rph_id: int,
    payload: RphInput,
    session: dict = Depends(current_teacher),
):
    return rph.update_rph(
        rph_id,
        session["teacher_id"],
        session["token"],
        payload.model_dump(),
    )


@app.delete("/rph/{rph_id}", status_code=204)
def delete_teacher_rph(
    rph_id: int,
    session: dict = Depends(current_teacher),
):
    rph.delete_rph(rph_id, session["teacher_id"], session["token"])
    return Response(status_code=204)

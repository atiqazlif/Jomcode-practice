# Fungsi validasi dan operasi CRUD untuk rekod RPH di Supabase.
from uuid import UUID
from fastapi import HTTPException
from auth import authed_client


def validate_rph(data: dict) -> dict:
    subjek = data["subjek"].strip()
    kelas = data["kelas"].strip()
    tajuk = data["tajuk"].strip()
    objektif = data["objektif"].strip()
    aktiviti = data["aktiviti"].strip()
    refleksi = data["refleksi"].strip()
    masa = data["masa"].strip()
    status = data["status"].strip()

    if not 1 <= len(subjek) <= 100:
        raise HTTPException(422, "Subjek mesti antara 1 hingga 100 aksara")
    if not 1 <= len(kelas) <= 60:
        raise HTTPException(422, "Kelas mesti antara 1 hingga 60 aksara")
    if not 1 <= len(tajuk) <= 160:
        raise HTTPException(422, "Tajuk mesti antara 1 hingga 160 aksara")
    if not objektif or not aktiviti:
        raise HTTPException(422, "Objektif dan Aktiviti wajib diisi")
    if status not in ("Draf", "Selesai"):
        raise HTTPException(422, "Status mesti 'Draf' atau 'Selesai'")

    return {
        "tarikh": data["tarikh"],
        "masa": masa,
        "subjek": subjek,
        "kelas": kelas,
        "tajuk": tajuk,
        "objektif": objektif,
        "aktiviti": aktiviti,
        "refleksi": refleksi,
        "status": status,
    }


def list_rph(teacher_id: UUID, token: str) -> list[dict]:
    res = (
        authed_client(token)
        .table("rph_records")
        .select("*")
        .eq("teacher_id", str(teacher_id))
        .order("tarikh", desc=True)
        .order("id", desc=True)
        .execute()
    )
    return res.data


def create_rph(teacher_id: UUID, token: str, payload: dict) -> dict:
    clean = validate_rph(payload)
    res = (
        authed_client(token)
        .table("rph_records")
        .insert({"teacher_id": str(teacher_id), **clean})
        .execute()
    )
    return res.data[0]


def update_rph(rph_id: int, teacher_id: UUID, token: str, payload: dict) -> dict:
    clean = validate_rph(payload)
    res = (
        authed_client(token)
        .table("rph_records")
        .update(clean)
        .eq("id", rph_id)
        .eq("teacher_id", str(teacher_id))
        .execute()
    )
    if not res.data:
        raise HTTPException(404, "Rekod RPH tidak ditemui")
    return res.data[0]


def delete_rph(rph_id: int, teacher_id: UUID, token: str) -> None:
    res = (
        authed_client(token)
        .table("rph_records")
        .delete()
        .eq("id", rph_id)
        .eq("teacher_id", str(teacher_id))
        .execute()
    )
    if not res.data:
        raise HTTPException(404, "Rekod RPH tidak ditemui")

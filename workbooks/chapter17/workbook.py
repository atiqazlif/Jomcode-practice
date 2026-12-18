# Run from workbooks/chapter17:
#   python3 -m uvicorn workbook:app --reload --port 8000
import os
from io import BytesIO
from uuid import uuid4
from PIL import Image, UnidentifiedImageError
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from supabase import create_client

load_dotenv()
app = FastAPI(title="Chapter 17 local storage lab")
LIMIT = 5 * 1024 * 1024


def storage():
    return create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_SECRET_KEY"],
    ).storage.from_("post-images")


# === Worked Example 1: Receive a multipart form ===
@app.post("/inspect")
async def inspect(title: str = Form(), image: UploadFile = File()):
    raw = await image.read(LIMIT + 1)
    if len(raw) > LIMIT:
        raise HTTPException(413, "Image is too large")
    return {"title": title.strip(), "bytes": len(raw)}


# === Worked Example 2: Verify image content ===
def validated_extension(raw: bytes) -> str:
    try:
        with Image.open(BytesIO(raw)) as image:
            image.verify()
            kind = image.format
    except (UnidentifiedImageError, OSError) as error:
        raise HTTPException(422, "Choose a valid image") from error
    extension = {"PNG": "png", "JPEG": "jpg", "WEBP": "webp"}.get(kind)
    if extension is None:
        raise HTTPException(422, "Unsupported image format")
    return extension


# === Worked Example 3: Store a uniquely named object ===
@app.post("/upload")
async def upload(image: UploadFile = File()):
    raw = await image.read(LIMIT + 1)
    if len(raw) > LIMIT:
        raise HTTPException(413, "Image is too large")
    extension = validated_extension(raw)
    path = f"lesson/{uuid4()}.{extension}"
    mime = "jpeg" if extension == "jpg" else extension
    storage().upload(path, raw, {"content-type": f"image/{mime}"})
    return {"path": path, "url": storage().get_public_url(path)}


# === Worked Example 4: Remove a practice object ===
@app.delete("/image", status_code=200)
def remove(path: str):
    if not path.startswith("lesson/") or ".." in path:
        raise HTTPException(422, "Only lesson objects are allowed")
    storage().remove([path])
    return {"removed": path}


# === Exercise 1: Bounded size rule ===
def valid_image_size(size: int) -> bool:
    return 0 < size <= LIMIT


# === Exercise 2: Replacement cleanup decision ===
def cleanup_target(old_path: str | None, new_path: str | None) -> str | None:
    if old_path and old_path != new_path:
        return old_path
    return None


if __name__ == "__main__":
    assert not valid_image_size(0)
    assert valid_image_size(LIMIT)
    assert not valid_image_size(LIMIT + 1)
    assert cleanup_target("u1/a.png", "u1/a.png") is None
    assert cleanup_target("u1/a.png", "u1/b.png") == "u1/a.png"
    assert cleanup_target("u1/a.png", None) == "u1/a.png"
    print("Chapter 17 exercise checks passed")

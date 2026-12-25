# Run from workbooks/chapter14:
#   python3 -m uvicorn workbook:app --reload --port 8000
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="JomCode Chapter 14")


# === Worked Example 1: Health endpoint ===
@app.get("/health")
def health():
    return {"ok": True}


# === Worked Example 2: Path and query parameters ===
@app.get("/posts/{post_id}")
def read_post(post_id: int, preview: bool = False):
    return {"id": post_id, "preview": preview}


# === Worked Example 3: Validated request body ===
class PostInput(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    body: str = Field(min_length=1, max_length=20000)


@app.post("/posts", status_code=201)
def create_post(payload: PostInput):
    return {"id": 1, **payload.model_dump()}


# === Worked Example 4: Explicit HTTP error ===
@app.get("/missing")
def missing():
    raise HTTPException(404, "Post not found")


# === Exercise 1: Greeting endpoint ===
@app.get("/greeting")
def greeting(name: str = "Reader"):
    return {"message": f"Hello, {name}"}


# === Exercise 2: Whitespace validation ===
@app.post("/checked-posts", status_code=201)
def create_checked_post(payload: PostInput):
    cleaned_title = payload.title.strip()
    if not cleaned_title:
        raise HTTPException(422, "Title must not be blank")
    return {"id": 1, "title": cleaned_title, "body": payload.body}

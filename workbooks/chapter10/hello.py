import json
import os
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path
from tempfile import TemporaryDirectory

# === Worked Example 1: JSON round trip ===
post = {"title": "Hello", "image": None}
encoded = json.dumps(post)
decoded = json.loads(encoded)
print(encoded)
print(decoded == post)

# === Worked Example 2: A temporary text file ===
with TemporaryDirectory() as folder:
    path = Path(folder) / "draft.txt"
    with path.open("w", encoding="utf-8") as file:
        file.write("Hello, JomCode")
    print(path.read_text(encoding="utf-8"))

# === Worked Example 3: Configuration defaults ===
origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
print(origin)
print(bool(os.getenv("SUPABASE_DB_URL")))

# === Worked Example 4: Check the active interpreter ===
print(sys.executable)
try:
    print(version("fastapi"))
except PackageNotFoundError:
    print("FastAPI is not installed in this interpreter")

# === Exercise 1: Store a draft ===
draft = {"title": "Catatan Hari Ini — JomCode 🚀", "image": None}
with TemporaryDirectory() as folder:
    draft_path = Path(folder) / "post.json"
    draft_path.write_text(json.dumps(draft, ensure_ascii=False), encoding="utf-8")
    loaded = json.loads(draft_path.read_text(encoding="utf-8"))
    print("Loaded title:", loaded["title"])
    print("Image is None:", loaded["image"] is None)


# === Exercise 2: Required setting ===
def get_required_setting(name):
    value = os.getenv(name)
    if not value:
        raise ValueError(f"Missing required setting: {name}")
    return value


try:
    get_required_setting("MISSING_API_KEY")
except ValueError as err:
    print(err)

os.environ["DEMO_SETTING"] = "configured"
print("Present setting:", get_required_setting("DEMO_SETTING"))

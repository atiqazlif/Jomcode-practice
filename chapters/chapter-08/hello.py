import json
from pathlib import Path

# === Worked Example 1: Import a standard module ===
path = Path("posts") / "draft.json"
print(path.name)
print(path.suffix)


# === Worked Example 2: A class and an instance ===
class Post:
    def __init__(self, title: str):
        self.title = title.strip()

    def preview(self) -> str:
        return self.title[:5]


post = Post(" Hello world ")
print(post.preview())


# === Worked Example 3: Annotations and optional values ===
def image_label(path: str | None) -> str:
    return "No image" if path is None else path


print(image_label(None))
print(image_label("a/photo.png"))


# === Exercise 1: Typed summary ===
def get_trimmed_title(post_data: dict[str, str]) -> str:
    return post_data["title"].strip()


sample_post = {"id": "p1", "title": " Hi "}
print("Trimmed:", get_trimmed_title(sample_post))
print("Original dict:", sample_post)


# === Exercise 2: Client-shaped object ===
class Counter:
    def __init__(self):
        self.count = 0

    def increment(self) -> None:
        self.count += 1


c1 = Counter()
c2 = Counter()
c1.increment()
print("Counter 1:", c1.count, "| Counter 2:", c2.count)


# === Worked Example 4: Qualified names and entry points ===
def main():
    print(json.dumps({"ok": True}))


if __name__ == "__main__":
    main()

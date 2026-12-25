# === Worked Example 1: Post field types ===
title = "Hello"
views = 12
published = True
image_path = None
print(type(title).__name__)
print(type(views).__name__)
print(type(published).__name__)
print(type(image_path).__name__)

# === Worked Example 2: Size and precedence ===
size_bytes = 1_500_000
size_mb = size_bytes / 1_000_000
print(size_mb)
print(2 + 3 * 4)
print((2 + 3) * 4)
print(23 // 5, 23 % 5)

# === Worked Example 3: Clean and preview text ===
title = "  My  Story  "
clean_title = title.strip()
print(clean_title)
print(clean_title[:5])
print("Go"[:5])
print(f"{clean_title}: {len(clean_title)} characters")

# === Worked Example 4: Known-valid input conversion ===
first = "12"
second = "8"
print(first + second)
total = int(first) + int(second)
print(total)
print(f"{total} posts published")

# === Exercise 1: Post summary ===
ex1_title = "  Go  "
views_a = "12"
views_b = "8"
ex1_published = True
ex1_image_path = None

preview = ex1_title.strip()[:5]
total_views = int(views_a) + int(views_b)
print(f"Preview: {preview} | Total views: {total_views} | Published: {ex1_published} | Image: {ex1_image_path}")

# === Exercise 2: File-size report ===
raw_email = "  Ada@Example.COM  "
clean_email = raw_email.strip().lower()
ex2_size_mb = 2_500_000 / 1_000_000
ex2_title = "  My  Story  ".strip()

print(clean_email)
print(f"{ex2_size_mb} MB")
print(repr(ex2_title))

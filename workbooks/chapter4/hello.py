# === Worked Example 1: Title length rules ===
title = "  Hello  ".strip()
valid = 1 <= len(title) <= 160
if valid:
    print("Ready")
else:
    print("Check title")

# === Worked Example 2: Choose one status ===
views = 25
if views == 0:
    label = "New"
elif views < 100:
    label = "Growing"
else:
    label = "Popular"
print(label)

# === Worked Example 3: Ownership decision ===
signed_in = True
user_id = "user-a"
author_id = "user-b"
can_edit = signed_in and user_id == author_id
print(can_edit)
print(not signed_in)

# === Worked Example 4: Missing and empty values ===
image_path = None
if image_path is None:
    print("No image")
title = ""
if not title:
    print("Blank title")
print(image_path == title)

# === Exercise 1: Publishing decision ===
ex1_signed_in = True
ex1_title = " Hello "
clean_title = ex1_title.strip()
can_publish = ex1_signed_in and (1 <= len(clean_title) <= 160)
print("Can publish:", can_publish)

# === Exercise 2: Image size decision ===
MAX_BYTES = 5 * 1_048_576
upload_size = 5_242_880

if upload_size is None:
    print("missing")
elif upload_size <= MAX_BYTES:
    print("acceptable")
else:
    print("too large")

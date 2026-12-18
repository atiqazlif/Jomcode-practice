# === Worked Example 1: A reusable preview ===
def preview(text, limit=5):
    return text.strip()[:limit]


print(preview(" Hello world "))
print(preview(" Hello world ", limit=8))


# === Worked Example 2: Return several results ===
def clean_fields(title, body):
    return title.strip(), body.strip()


title, body = clean_fields(" Hi ", " Welcome ")
print(title)
print(body)


# === Worked Example 3: Local scope ===
title = "Outside"


def label():
    title = "Inside"
    return title


print(label())
print(title)


# === Worked Example 4: Guard clauses ===
def can_edit(user_id, author_id):
    if user_id is None:
        return False
    return user_id == author_id


print(can_edit(None, "a"))
print(can_edit("a", "a"))


# === Exercise 1: Title validator ===
def valid_title(text):
    return 1 <= len(text.strip()) <= 160


print("Whitespace:", valid_title("   "))
print("160 chars:", valid_title("a" * 160))
print("161 chars:", valid_title("a" * 161))


# === Exercise 2: Safe list default ===
def add_title(new_title, titles=None):
    if titles is None:
        titles = []
    titles.append(new_title)
    return titles


list_a = add_title("First")
list_b = add_title("Second")
print("Separate lists:", list_a, list_b)

existing = ["Existing"]
add_title("Added", existing)
print("Supplied list:", existing)

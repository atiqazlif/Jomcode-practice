# === Worked Example 1: Handle a known conversion error ===
def parse_count(text):
    try:
        return int(text)
    except ValueError:
        return None


print(parse_count("12"))
print(parse_count("twelve"))


# === Worked Example 2: Raise a useful error ===
def clean_title(text):
    title = text.strip()
    if not title:
        raise ValueError("Title is required")
    if len(title) > 160:
        raise ValueError("Title must be 160 characters or fewer")
    return title


try:
    clean_title("   ")
except ValueError as error:
    print(error)


# === Worked Example 3: Boundary assertions ===
def allowed_size(size):
    return 0 < size <= 5 * 1024 * 1024


assert not allowed_size(0)
assert allowed_size(5 * 1024 * 1024)
assert not allowed_size(5 * 1024 * 1024 + 1)
print("3 checks passed")


# === Worked Example 4: Inspect intermediate values ===
raw = "  Hello  "
cleaned = raw.strip()
print(repr(raw), len(raw))
print(repr(cleaned), len(cleaned))
assert len(cleaned) == 5


# === Exercise 1: Nonnegative counts ===
def parse_nonnegative(text):
    try:
        value = int(text)
    except ValueError:
        return None
    if value < 0:
        return None
    return value


print("0 ->", parse_nonnegative("0"))
print("-1 ->", parse_nonnegative("-1"))
print("abc ->", parse_nonnegative("abc"))


# === Exercise 2: Regression checks ===
assert clean_title("  Normal Title  ") == "Normal Title"

invalid_titles = ["   ", "a" * 161]
for bad in invalid_titles:
    try:
        clean_title(bad)
        raise AssertionError("Expected ValueError for invalid title")
    except ValueError:
        pass

print("Regression checks passed")

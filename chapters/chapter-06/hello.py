# === Worked Example 1: Number each post ===
titles = ["Hello", "Launch"]
for number, title in enumerate(titles, start=1):
    print(f"{number}. {title}")

# === Worked Example 2: Filter and transform ===
posts = [
    {"title": "Hello", "views": 2},
    {"title": "Launch", "views": 12},
]
popular = [p["title"].upper() for p in posts if p["views"] >= 10]
print(popular)

# === Worked Example 3: A bounded while loop ===
attempt = 0
while attempt < 3:
    attempt += 1
    print(f"Attempt {attempt}")

# === Worked Example 4: Totals and early exit ===
views = [3, 0, 7]
total = 0
for value in views:
    total += value
print(total)

for value in views:
    if value == 0:
        print("Unviewed post found")
        break

# === Exercise 1: Search titles ===
all_titles = ["Python Tips", "Web Basics", "Pytest Guide"]
search = "py"
matches = [t for t in all_titles if search.lower() in t.lower()]
print("Search 'py':", matches)

empty_search = ""
all_matches = [t for t in all_titles if empty_search.lower() in t.lower()]
print("Search '':", all_matches)

# === Exercise 2: Author counts ===
authors = ["Ada", "Lin", "Ada"]
counts = {}
for author in authors:
    counts[author] = counts.get(author, 0) + 1
print("Author counts:", counts)

empty_authors = []
empty_counts = {}
for author in empty_authors:
    empty_counts[author] = empty_counts.get(author, 0) + 1
print("Empty input:", empty_counts)

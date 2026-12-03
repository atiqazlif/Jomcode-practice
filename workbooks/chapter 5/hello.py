# === Worked Example 1: A list of titles ===
titles = ["Hello", "Learning"]
titles.append("Launch")
print(titles[0])
print(titles[-1])
print(len(titles))

# === Worked Example 2: A post dictionary ===
post = {"id": "p1", "title": "Hello"}
post["title"] = "Updated"
print(post["title"])
print(post.get("image_path"))
print("title" in post)

# === Worked Example 3: Tuples and unique authors ===
dimensions = (640, 480)
width, height = dimensions
authors = {"Ada", "Lin", "Ada"}
print(width, height)
print(sorted(authors))

# === Worked Example 4: Copies and shared references ===
post = {"title": "Original"}
alias = post
copy = post.copy()
alias["title"] = "Changed"
print(post["title"])
print(copy["title"])

# === Exercise 1: Post collection ===
posts = [
    {"id": "p1", "title": "Hello"},
    {"id": "p2", "title": "Draft"},
]
posts[1]["title"] = "Revised"
print("Length:", len(posts))
print("First:", posts[0]["title"])
print("Second:", posts[1]["title"])

# === Exercise 2: Unique formats ===
formats = ["PNG", "JPEG", "PNG", "WEBP"]
unique_count = len(set(formats))
print("Unique count:", unique_count)
print("Original list:", formats)

import json
from urllib.parse import parse_qs, urlparse

# === Worked Example 1: Parts of a URL ===
url = urlparse("http://localhost:8000/posts?limit=2")
print(url.scheme, url.hostname, url.port)
print(url.path)
print(parse_qs(url.query))

# === Worked Example 2: Methods and intent ===
operations = {
    "GET": "read",
    "POST": "create",
    "PUT": "replace/update",
    "DELETE": "remove",
}
for method, intent in operations.items():
    print(method, intent)

# === Worked Example 3: Status and body ===
status = 201
body = '{"id": "p1", "title": "Hello"}'
if 200 <= status < 300:
    post = json.loads(body)
    print(post["title"])
print(status == 204)

# === Worked Example 4: Headers and origins ===
headers = {"Content-Type": "application/json"}
origin = "http://localhost:5173"
api_origin = "http://localhost:8000"
print(headers["Content-Type"])
print(origin == api_origin)


# === Exercise 1: Response classifier ===
def classify_status(code):
    if 200 <= code < 300:
        return "success"
    elif 400 <= code < 500:
        return "client error"
    elif 500 <= code < 600:
        return "server error"
    return "other"


print("200:", classify_status(200))
print("204:", classify_status(204))
print("401:", classify_status(401))
print("500:", classify_status(500))

# === Exercise 2: API contract ===
get_posts_response = {
    "status": 200,
    "body": [
        {"id": "p1", "title": "Hello", "image": None},
        {"id": "p2", "title": "Launch", "image": "cover.png"},
    ],
}
delete_post_response = {
    "status": 204,
    "body": None,
}
print("GET /posts count:", len(get_posts_response["body"]))
print("DELETE status & body:", delete_post_response["status"], delete_post_response["body"])

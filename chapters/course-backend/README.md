# Course Backend — Guided FastAPI & Supabase Service

Guided bootcamp backend project from **Chapters 15–17**, demonstrating modular FastAPI architecture with PostgreSQL CRUD, Supabase JWT authentication, and Supabase Storage image uploads.

## Modules

- `main.py` — FastAPI application, CORS setup, and `/health`, `/signup`, `/login`, `/me`, `/posts` routes.
- `auth.py` — Supabase Auth sign-up, login, and Bearer token verification.
- `posts.py` & `database.py` — PostgreSQL query helpers and validation.
- `storage.py` — Image validation and upload handling with Supabase Storage.
- `config.py` — Environment configuration loader (`.env.example`).

## Running Locally

```bash
cp .env.example .env
python3 -m uvicorn main:app --reload --port 8000
```

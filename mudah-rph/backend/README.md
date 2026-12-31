# Mudah RPH — Backend API (FastAPI)

REST API service for **Mudah RPH**, handling teacher authentication, input validation, and protected CRUD operations against Supabase PostgreSQL.

## Modules

| File | Responsibility |
| --- | --- |
| `main.py` | FastAPI application setup, CORS middleware, Pydantic `RphInput` schema, and API routes. |
| `auth.py` | Supabase Auth integration (`signup`, `login`), Bearer JWT verification (`current_teacher`), and scoped PostgREST client (`authed_client`). |
| `rph.py` | Server-side field validation (`validate_rph`) and CRUD queries against `public.rph_records`. |
| `config.py` | Environment variable loader (`load_dotenv`), required-setting checks, and CORS `ORIGINS`. |

## API Endpoints

| Method | Path | Auth Required | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | No | Service health check (`{"ok": true}`) |
| `POST` | `/signup` | No | Register a new teacher account |
| `POST` | `/login` | No | Authenticate and return JWT `access_token` |
| `GET` | `/rph` | Bearer JWT | List all RPH records belonging to the authenticated teacher |
| `POST` | `/rph` | Bearer JWT | Validate and create a new RPH record (`201 Created`) |
| `PUT` | `/rph/{rph_id}` | Bearer JWT | Validate and update an existing RPH record |
| `DELETE` | `/rph/{rph_id}` | Bearer JWT | Delete an existing RPH record (`204 No Content`) |

## Running Locally

```bash
cp .env.example .env
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn main:app --reload --port 8000
```

Interactive Swagger documentation is available at `http://127.0.0.1:8000/docs`.

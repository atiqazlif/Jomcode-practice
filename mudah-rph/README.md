# Mudah RPH — Bilingual Daily Lesson Plan Studio

**Mudah RPH** is a full-stack web application built to streamline creating, managing, copying, and printing **Daily Lesson Plans (*Rancangan Pengajaran Harian / RPH*)** for educators.

- **Live Web App:** https://mudah-rph.pages.dev
- **Live API Docs:** https://mudah-rph-api.onrender.com/docs

---

## Key Features

1. **Teacher Authentication & Row-Level Security (RLS)**
   - Account registration and sign-in backed by **Supabase Auth** and JWT Bearer tokens.
   - Strict PostgreSQL **RLS policies** ensure every teacher can only view, create, update, and delete their own records (`auth.uid() = teacher_id`).
2. **Full CRUD Lesson Plan Management**
   - Create, view, search, filter by status (*Draft / Completed*), edit, and safely delete lesson plans with server-side validation and native modal confirmation.
   - One-click **Fill Sample / Isi Contoh** template to speed up testing and demonstrations.
3. **Bilingual Interface (`BM` | `EN`) & Official Print / Copy Sheet**
   - Instant interface switching between **Bahasa Melayu** and **English** (persisted in `localStorage`).
   - Formatted printable RPH report sheet (`window.print()` with `@media print` styling and official sign-off lines) plus 1-click plain-text copy.

---

## Tech Stack & Deployment Architecture

| Layer | Technology | Hosting |
| --- | --- | --- |
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, Lucide Icons | Cloudflare Pages |
| **Backend** | Python 3, FastAPI, Pydantic, Uvicorn | Render Web Service |
| **Database & Auth** | PostgreSQL, Row-Level Security, Supabase Auth | Supabase |

---

## Project Structure

```text
mudah-rph/
├── backend/       # FastAPI service (main.py, auth.py, rph.py, config.py)
├── frontend/      # React + Vite web client (src/App.jsx, components/, lib/)
└── supabase/      # PostgreSQL table definition & RLS policies (schema.sql)
```

---

## Local Development Setup

### 1. Database Schema
Run [`supabase/schema.sql`](./supabase/schema.sql) once in the Supabase SQL Editor to create `public.rph_records` and enable Row-Level Security.

### 2. Backend (`mudah-rph/backend/`)
```bash
cd mudah-rph/backend
cp .env.example .env
# Fill SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in .env
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn main:app --reload --port 8000
```

### 3. Frontend (`mudah-rph/frontend/`)
```bash
cd mudah-rph/frontend
npm ci
npm run dev
```

Open `http://127.0.0.1:5173`. See [`backend/README.md`](./backend/README.md) and [`frontend/README.md`](./frontend/README.md) for component and endpoint details.

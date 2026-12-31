# JomCode Full-Stack Coding Bootcamp & Mudah RPH

A structured full-stack software engineering repository covering Python fundamentals, PostgreSQL database design, FastAPI REST services, Supabase authentication and Row-Level Security (RLS), modern React + Vite interfaces, and production cloud deployment — culminating in the **Mudah RPH** capstone application.

---

## Capstone Project: [Mudah RPH](./mudah-rph)

**Mudah RPH** is a bilingual (**Bahasa Melayu / English**) full-stack web application designed to help Malaysian educators write, organize, copy, and print **Daily Lesson Plans (*Rancangan Pengajaran Harian*)**.

| Resource | Link |
| --- | --- |
| **Live Web Application (Cloudflare Pages)** | https://mudah-rph.pages.dev |
| **Live REST API Docs (Render / Swagger UI)** | https://mudah-rph-api.onrender.com/docs |
| **API Health Endpoint** | https://mudah-rph-api.onrender.com/health |
| **Project Documentation** | [`mudah-rph/README.md`](./mudah-rph/README.md) |

---

## Repository Structure

```text
.
├── chapters/
│   ├── chapter-03/          # Values, Types, Operators, and Strings
│   ├── chapter-04/          # Comparisons, Boolean Logic, and Conditions
│   ├── chapter-05/          # Lists, Tuples, Dictionaries, and Sets
│   ├── chapter-06/          # Loops and Data Processing
│   ├── chapter-07/          # Functions, Parameters, Return Values, and Scope
│   ├── chapter-08/          # Modules, Packages, Objects, and Type Annotations
│   ├── chapter-09/          # Errors, Debugging, and Basic Testing
│   ├── chapter-10/          # Files, JSON, Virtual Environments, and Configuration
│   ├── chapter-11/          # HTTP, JSON, and API Fundamentals
│   ├── chapter-12/          # PostgreSQL and SQL Fundamentals
│   ├── chapter-13/          # Relationships, Joins, Constraints, and Transactions
│   ├── chapter-14/          # FastAPI, Uvicorn, and Swagger Fundamentals
│   ├── chapter-15/          # FastAPI with PostgreSQL and Application Structure
│   ├── chapter-16/          # Supabase Authentication and Authorization
│   ├── chapter-17/          # Image Uploads and Supabase Storage
│   ├── chapter-18/          # HTML Page Structure and Forms
│   ├── chapter-19/          # CSS Styling and Responsive Layouts
│   ├── chapter-20/          # JavaScript Fundamentals and Data Transformation
│   ├── course-backend/      # Guided Full-Stack Backend (FastAPI + Supabase)
│   └── lesson-frontend/     # Guided Full-Stack Frontend (React + Vite CRUD)
└── mudah-rph/               # Capstone Project: Mudah RPH (Full-Stack App)
    ├── backend/             # Python FastAPI REST API
    ├── frontend/            # React + Vite + Tailwind CSS v4 Web Client
    └── supabase/            # PostgreSQL Schema & Row-Level Security Policies
```

---

## Bootcamp Curriculum Modules (`chapters/`)

| Module | Topic | Key Files |
| --- | --- | --- |
| [`chapter-03`](./chapters/chapter-03) | Values, Types, Operators, and Strings | `hello.py` |
| [`chapter-04`](./chapters/chapter-04) | Comparisons, Boolean Logic, and Conditions | `hello.py` |
| [`chapter-05`](./chapters/chapter-05) | Lists, Tuples, Dictionaries, and Sets | `hello.py` |
| [`chapter-06`](./chapters/chapter-06) | Loops and Data Processing | `hello.py` |
| [`chapter-07`](./chapters/chapter-07) | Functions, Parameters, Return Values, and Scope | `hello.py` |
| [`chapter-08`](./chapters/chapter-08) | Modules, Packages, Objects, and Type Annotations | `hello.py` |
| [`chapter-09`](./chapters/chapter-09) | Errors, Debugging, and Basic Testing | `hello.py` |
| [`chapter-10`](./chapters/chapter-10) | Files, JSON, Virtual Environments, and Configuration | `hello.py` |
| [`chapter-11`](./chapters/chapter-11) | HTTP, JSON, and API Fundamentals | `hello.py` |
| [`chapter-12`](./chapters/chapter-12) | PostgreSQL and SQL Fundamentals | `workbook.sql`, `reset.sql` |
| [`chapter-13`](./chapters/chapter-13) | Relationships, Joins, Constraints, and Transactions | `workbook.sql`, `reset.sql` |
| [`chapter-14`](./chapters/chapter-14) | FastAPI, Uvicorn, and Swagger Fundamentals | `workbook.py` |
| [`chapter-15`](./chapters/chapter-15) | FastAPI with PostgreSQL and Application Structure | `workbook.py`, `schema.sql`, `connection_check.py` |
| [`chapter-16`](./chapters/chapter-16) | Supabase Authentication and Authorization | `workbook.py`, `.env.example` |
| [`chapter-17`](./chapters/chapter-17) | Image Uploads and Supabase Storage | `workbook.py`, `.env.example` |
| [`chapter-18`](./chapters/chapter-18) | HTML Page Structure and Forms | `index.html`, `sample.svg` |
| [`chapter-19`](./chapters/chapter-19) | CSS Styling and Responsive Layouts | `index.html`, `workbook.css` |
| [`chapter-20`](./chapters/chapter-20) | JavaScript Fundamentals and Data Transformation | `workbook.mjs` |
| [`course-backend`](./chapters/course-backend) | Guided Full-Stack Backend (FastAPI + Supabase Auth & Storage) | `main.py`, `auth.py`, `posts.py`, `storage.py` |
| [`lesson-frontend`](./chapters/lesson-frontend) | Guided Full-Stack Frontend (React + Vite CRUD Client) | `src/App.jsx`, `src/components/`, `src/lib/api.js` |

---

## Security & Data Protection

- **Zero Secrets in Version Control:** All `.env` files, private keys, local databases, dependencies (`node_modules/`, `.venv/`), build outputs (`dist/`), editor settings, and private course PDFs are strictly excluded via `.gitignore`. Only placeholder `.env.example` templates are committed.
- **Database Isolation (RLS):** Production records in Supabase PostgreSQL (`public.rph_records`) enforce **Row-Level Security**, ensuring each authenticated teacher can only access and manage their own lesson plans.
- **Token-Verified API:** Every protected FastAPI endpoint validates the caller's Supabase JWT Bearer token before executing database operations.

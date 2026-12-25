# JomCode Bootcamp Practice

Repositori ini disusun mengikut turutan pembelajaran **JomCode Bootcamp**, diikuti dengan projek akhir **Mudah RPH** di bahagian paling bawah.

## Struktur Repositori

```text
chapters/
├── chapter-03/
├── chapter-04/
├── chapter-05/
├── chapter-06/
├── chapter-07/
├── chapter-08/
├── chapter-09/
├── chapter-10/
├── chapter-11/
├── chapter-12/
├── chapter-13/
├── chapter-14/
├── chapter-15/
├── chapter-16/
├── chapter-17/
├── chapter-18/
├── chapter-19/
├── chapter-20/
├── course_backend/
└── lesson-frontend/
mudah-rph/
├── backend/
├── frontend/
└── supabase/
```

## 1. Latihan Mengikut Chapter (`chapters/`)

| Folder | Kandungan |
| --- | --- |
| [`chapter-03`](./chapters/chapter-03) – [`chapter-11`](./chapters/chapter-11) | Latihan asas Python (`hello.py`) |
| [`chapter-12`](./chapters/chapter-12) – [`chapter-13`](./chapters/chapter-13) | Latihan SQL & reset pangkalan data (`workbook.sql`, `reset.sql`) |
| [`chapter-14`](./chapters/chapter-14) | Latihan Python & pangkalan data (`workbook.py`) |
| [`chapter-15`](./chapters/chapter-15) | Sambungan Supabase & skema SQL (`connection_check.py`, `schema.sql`, `workbook.py`) |
| [`chapter-16`](./chapters/chapter-16) – [`chapter-17`](./chapters/chapter-17) | Latihan integrasi Supabase (`workbook.py`) |
| [`chapter-18`](./chapters/chapter-18) – [`chapter-19`](./chapters/chapter-19) | Latihan HTML & CSS (`index.html`, `workbook.css`, `sample.svg`) |
| [`chapter-20`](./chapters/chapter-20) | Latihan JavaScript (`workbook.mjs`) |
| [`course_backend`](./chapters/course_backend) | Contoh backend FastAPI + Supabase (`main.py`, `auth.py`, `posts.py`, `storage.py`) |
| [`lesson-frontend`](./chapters/lesson-frontend) | Contoh frontend React + Vite |

## 2. Projek Akhir: Mudah RPH (`mudah-rph/`)

Aplikasi web **CRUD** penuh untuk memudahkan guru menulis, mengurus, dan mencetak **Rancangan Pengajaran Harian (RPH)**.

* **Frontend:** React + Vite + Tailwind CSS (`mudah-rph/frontend/`)
* **Backend:** Python FastAPI (`mudah-rph/backend/`)
* **Database & Auth:** Supabase PostgreSQL dengan Row Level Security (`mudah-rph/supabase/schema.sql`)

> **Nota Keselamatan:** Fail rahsia (`.env`), `node_modules/`, `.venv/`, `dist/`, dan nota `pdf/` diabaikan melalui `.gitignore` dan tidak dimuat naik ke GitHub.

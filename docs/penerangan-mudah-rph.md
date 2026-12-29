# Panduan Faham CRUD, Kod & Deployment — Mudah RPH

Panduan ini fokus **100% pada satu projek akhir sahaja: `mudah-rph/`**. Ditulis dalam Bahasa Melayu yang ringkas supaya kamu **benar-benar faham cara CRUD berfungsi** (tidak perlu hafal kod) dan boleh terus **deploy ke Render + Cloudflare Pages** mengikut Chapter 26.

---

## Bahagian 1: Faham CRUD Sampai Boleh Terang Tanpa Hafal

Bayangkan **Mudah RPH** seperti sebuah **restoran**:
* **Frontend (React — `mudah-rph/frontend/`)** = **Meja makan & menu** tempat cikgu klik butang.
* **Backend (FastAPI — `mudah-rph/backend/`)** = **Dapur** yang semak kad akses (token), semak isi borang, dan hantar arahan ke stor.
* **Database (Supabase PostgreSQL + RLS — `mudah-rph/supabase/schema.sql`)** = **Stor & pengawal pintu** yang simpan rekod RPH dalam jadual `public.rph_records`.

**CRUD** hanyalah **4 kerja asas pada data**:
* **C — Create** *(Cipta RPH baru)* → `POST /rph`
* **R — Read** *(Baca / papar senarai RPH)* → `GET /rph`
* **U — Update** *(Edit / kemaskini RPH)* → `PUT /rph/{rph_id}`
* **D — Delete** *(Padam RPH)* → `DELETE /rph/{rph_id}`

```mermaid
flowchart LR
    C["Cikgu (Browser)"] --> FE["React Frontend<br/>App.jsx & Components"]
    FE -->|"api.js + Bearer Token"| BE["FastAPI Backend<br/>main.py -> auth.py -> rph.py"]
    BE -->|"Semak Token"| SA["Supabase Auth"]
    BE -->|"SELECT / INSERT / UPDATE / DELETE"| DB["Supabase PostgreSQL<br/>public.rph_records + RLS"]
```

### 4 Cerita Mudah CRUD (Dari Klik Hingga Keluar Result di Skrin)

#### 1. CREATE — Cikgu Simpan RPH Baru (`POST /rph`)
1. Cikgu isi borang dalam [RphForm.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphForm.jsx) (atau klik **Isi Contoh / Fill Sample**) dan tekan **Simpan RPH**.
2. `RphForm.jsx` hantar objek data borang ke `handleCreate(payload)` dalam [App.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/App.jsx).
3. [api.js](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/lib/api.js) bungkus data jadi JSON, selitkan header `Authorization: Bearer <token>`, lalu hantar **`POST /rph`**.
4. [main.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/main.py) (`@app.post("/rph", status_code=201)`) terima permintaan:
   * Pydantic `RphInput` pastikan semua medan wajib ada.
   * `Depends(current_teacher)` dalam [auth.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/auth.py) sahkan token dengan **Supabase Auth** untuk dapatkan `teacher_id` sebenar.
5. `create_rph()` dalam [rph.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/rph.py) bersihkan teks (`validate_rph`) dan jalankan `.insert({"teacher_id": ..., **clean})`.
6. Supabase jalankan SQL `INSERT INTO public.rph_records ...`, semak polisi **RLS** (`Teachers can insert own RPH`), simpan baris baru, dan pulangkan rekod itu dengan status **`201 Created`**.
7. `App.jsx` tambah rekod baru ke paling atas senarai (`setRecords([created, ...current])`) → **kad RPH baru terus muncul di skrin bersama mesej hijau!**

#### 2. READ — Senarai RPH Dimuat Turun Automatik (`GET /rph`)
1. Sebaik sahaja cikgu berjaya log masuk, `token` berubah daripada kosong kepada JWT token.
2. `useEffect(..., [token])` dalam [App.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/App.jsx) berjalan automatik dan memanggil **`GET /rph`** dengan `Bearer <token>`.
3. [main.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/main.py) (`@app.get("/rph")`) sahkan token melalui `current_teacher`, lalu panggil `list_rph()` dalam [rph.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/rph.py).
4. `rph.py` panggil `.select("*").eq("teacher_id", ...).order("tarikh", desc=True).order("id", desc=True)`.
5. Supabase jalankan SQL `SELECT * FROM public.rph_records ...`, semak polisi **RLS** (`Teachers can view own RPH`), dan pulangkan senarai JSON dengan status **`200 OK`**.
6. `App.jsx` simpan dalam `records`, tapis ikut carian/status (`filteredRecords`), dan [RphList.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphList.jsx) melukis setiap rekod menjadi kad menggunakan `.map()`.

#### 3. UPDATE — Cikgu Edit RPH Sedia Ada (`PUT /rph/{rph_id}`)
1. Cikgu klik butang **Edit** pada kad dalam [RphList.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphList.jsx) → `App.jsx` simpan rekod itu ke state `editing` → [RphForm.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphForm.jsx) dipaparkan semula dengan data lama sedia terisi (`key={editing.id}`).
2. Cikgu ubah teks (contoh: tambah refleksi atau tukar status kepada **Selesai**) dan klik **Simpan Perubahan**.
3. `handleUpdate(payload)` hantar **`PUT /rph/{id}`** bersama data baru dan `Bearer <token>`.
4. `update_rph()` dalam [rph.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/rph.py) sahkan data (`validate_rph`) dan jalankan `.update(clean).eq("id", rph_id).eq("teacher_id", ...)`.
5. Supabase jalankan SQL `UPDATE public.rph_records SET ... WHERE id = ...`, semak polisi **RLS** (`Teachers can update own RPH`), dan pulangkan rekod terkini (`200 OK`).
6. `App.jsx` gantikan kad lama dalam state menggunakan `.map()` dan tutup mod edit → **kad RPH terus dikemaskini di skrin tanpa perlu refresh!**

#### 4. DELETE — Cikgu Padam RPH (`DELETE /rph/{rph_id}`)
1. Cikgu klik **Padam / Delete** pada kad → `requestDelete(item)` buka kotak pengesahan natif `<dialog>` (`showModal()`).
2. Cikgu klik **Ya, Padam / Yes, Delete** → `confirmDelete()` hantar **`DELETE /rph/{id}`** bersama `Bearer <token>`.
3. `delete_rph()` dalam [rph.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/rph.py) jalankan `.delete().eq("id", rph_id).eq("teacher_id", ...)`.
4. Supabase jalankan SQL `DELETE FROM public.rph_records WHERE id = ...`, semak polisi **RLS** (`Teachers can delete own RPH`), dan backend balas status **`204 No Content`** (berjaya padam, tiada data dipulangkan).
5. `App.jsx` buang rekod itu daripada senarai menggunakan `.filter()` → **kad terus hilang dari skrin!**

### Jadual Ringkasan CRUD (1 Pandang Terus Ingat)

| Operasi | Aksi Pengguna | HTTP & Endpoint | Backend (`rph.py`) | SQL & RLS di Supabase | Status Code |
| --- | --- | --- | --- | --- | --- |
| **Create** | Klik **Simpan RPH** | `POST /rph` | `create_rph` + `validate_rph` | `INSERT` + *"insert own RPH"* | `201 Created` |
| **Read** | Automatik selepas login | `GET /rph` | `list_rph` | `SELECT` + *"view own RPH"* | `200 OK` |
| **Update** | **Edit** → **Simpan Perubahan** | `PUT /rph/{id}` | `update_rph` + `validate_rph` | `UPDATE` + *"update own RPH"* | `200 OK` |
| **Delete** | **Padam** → **Ya, Padam** | `DELETE /rph/{id}` | `delete_rph` | `DELETE` + *"delete own RPH"* | `204 No Content` |

---

## Bahagian 2: Skrip Jawab Soalan Cikgu (Ayat Pendek & Semula Jadi)

Gunakan ayat ringkas ini kalau cikgu tanya masa pembentangan:

1. ***"Terangkan CRUD dalam projek kamu."***
   > *"CRUD ialah 4 operasi asas data dalam Mudah RPH. **Create** bila guru simpan RPH baru melalui `POST /rph`. **Read** bila sistem tarik senarai RPH milik guru secara automatik selepas log masuk melalui `GET /rph`. **Update** bila guru edit tajuk, refleksi, atau status melalui `PUT /rph/{id}`. **Delete** bila guru sahkan padam dalam kotak dialog melalui `DELETE /rph/{id}`. Semuanya disambungkan dari React Frontend ke FastAPI Backend dan disimpan dalam Supabase PostgreSQL."*

2. ***"Apa fungsi setiap fail di Backend (`mudah-rph/backend/`)?"***
   > *"Backend saya cuma ada 4 fail yang kemas: `config.py` baca tetapan `.env` dan CORS, `auth.py` urus daftar, log masuk dan semak Bearer Token guru, `rph.py` buat validasi data dan 4 operasi CRUD ke Supabase, dan `main.py` ialah pintu utama FastAPI yang sambungkan semua endpoint."*

3. ***"Macam mana kamu pastikan cikgu A tak boleh tengok atau padam RPH cikgu B?"***
   > *"Ada dua lapisan keselamatan. Pertama di Backend (`auth.py`), setiap endpoint `/rph` wajib melalui `Depends(current_teacher)` untuk sahkan JWT token dengan Supabase Auth. Kedua di Database (`schema.sql`), saya aktifkan **Row Level Security (RLS)** dengan syarat `auth.uid() = teacher_id`, dan backend juga menapis `.eq('teacher_id', ...)`."*

4. ***"Apa ciri tambahan dalam UI/UX kamu?"***
   > *"Pertama, **Dwibahasa (`BM` | `EN`)** menggunakan kamus `lib/i18n.js` — cikgu boleh tukar keseluruhan skrin, borang, dan cetakan laporan ke Bahasa Melayu atau English dengan 1 klik, manakala nilai status dalam database kekal konsisten (`Draf`/`Selesai`). Kedua, butang **Isi Contoh** untuk percepat demo, kad statistik yang boleh diklik untuk tapis senarai, kotak dialog pengesahan padam (`<dialog>`), serta helaian **Salin Teks & Cetak PDF** lengkap dengan ruangan tandatangan."*

5. ***"Apa maksud status code `200`, `201`, `204`, `401`, `404`, `422`?"***
   > *"`200` berjaya baca/edit, `201` berjaya cipta rekod baru, `204` berjaya padam tanpa pulangkan isi, `401` belum log masuk atau token tidak sah, `404` rekod RPH tidak dijumpai, dan `422` isi borang tidak sah (contohnya medan wajib kosong)."*

---

## Bahagian 3: Peta Ringkas Setiap Fail (`mudah-rph/`)

| Fail | Peranan Utama |
| --- | --- |
| [supabase/schema.sql](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/supabase/schema.sql) | Struktur jadual `public.rph_records` + 4 polisi keselamatan RLS. |
| [backend/config.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/config.py) | Muat `.env`, fungsi `required()`, dan senarai `ORIGINS` CORS. |
| [backend/auth.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/auth.py) | `signup()`, `login()`, `current_teacher()`, dan `authed_client(token)`. |
| [backend/rph.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/rph.py) | `validate_rph()` serta 4 fungsi CRUD (`list_rph`, `create_rph`, `update_rph`, `delete_rph`). |
| [backend/main.py](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/backend/main.py) | Aplikasi FastAPI, CORS middleware, model `RphInput`, dan 7 endpoint (`/health`, `/signup`, `/login`, `GET/POST/PUT/DELETE /rph`). |
| [frontend/src/lib/api.js](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/lib/api.js) | Penghantar `fetch()` yang lampirkan `Authorization: Bearer <token>` dan guna `VITE_API_URL || '/api'`. |
| [frontend/src/lib/i18n.js](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/lib/i18n.js) | Kamus dwibahasa `BM` & `EN`, label subjek/status, dan templat contoh RPH. |
| [frontend/src/hooks/useRequest.js](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/hooks/useRequest.js) | Kawal status `busy`, `error`, `message`, dan halang klik berganda. |
| [frontend/src/App.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/App.jsx) | Pengawal utama: penukar bahasa `BM`/`EN`, sesi `localStorage`, CRUD handlers, statistik, carian, dan `<dialog>` padam. |
| [frontend/src/components/AuthForm.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/AuthForm.jsx) | Paparan pengenalan dwibahasa & kad tab Log Masuk / Daftar Baru (dengan butang tunjuk kata laluan). |
| [frontend/src/components/RphForm.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphForm.jsx) | Borang tulis & edit RPH + butang **Isi Contoh** + pilihan radio status. |
| [frontend/src/components/RphList.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphList.jsx) | Paparan senarai kad RPH dengan jalur warna status dan butang Lihat/Edit/Padam. |
| [frontend/src/components/RphDetail.jsx](file:///Users/atiqazlf/Desktop/Jomcode.bootcamp/mudah-rph/frontend/src/components/RphDetail.jsx) | Helaian laporan RPH rasmi dwibahasa dengan fungsi **Salin Teks**, **Cetak / PDF**, dan ruangan tandatangan cetakan. |

---

## Bahagian 4: Senarai Semak Deployment Chapter 26 (Render + Cloudflare Pages)

Ikut 3 langkah ini mengikut urutan (Backend di Render **dahulu**, supaya kita dapat URL Render untuk dimasukkan ke Cloudflare Pages):

### Langkah 1: Deploy Backend di Render (`https://dashboard.render.com`)
1. Log masuk Render → **New +** → **Web Service** → sambung GitHub repo **`atiqazlif/Jomcode-practice`** (branch `main`).
2. Isi tetapan binaan ini:

| Medan Render | Nilai Tepat |
| --- | --- |
| **Name** | `mudah-rph-api` |
| **Root Directory** | `mudah-rph/backend` |
| **Runtime** | `Python 3` (Instance Type: **Free**) |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `uvicorn main:app --host 0.0.0.0 --port $PORT` |
| **Health Check Path** | `/health` |

3. Tambah **Environment Variables** *(salin nilai `SUPABASE_URL` dan `SUPABASE_PUBLISHABLE_KEY` daripada fail tempatan `mudah-rph/backend/.env` kamu)*:
   * `SUPABASE_URL` = *(URL projek Supabase kamu)*
   * `SUPABASE_PUBLISHABLE_KEY` = *(publishable key projek Supabase kamu)*
   * `FRONTEND_ORIGIN` = `http://localhost:5173` *(kemaskini ke URL Cloudflare Pages selepas Langkah 2)*
   * `PYTHON_VERSION` = `3.11.11`
4. Klik **Create Web Service** → tunggu status **Live** → salin URL HTTPS (contoh: `https://mudah-rph-api.onrender.com`) dan uji `/health` → keluar `{"ok": true}`.

### Langkah 2: Deploy Frontend di Cloudflare Pages (`https://dash.cloudflare.com`)
1. Buka **Workers & Pages** → **Create application** → **Pages** → **Connect to Git** → pilih **`atiqazlif/Jomcode-practice`** (branch `main`).
2. Isi tetapan binaan ini:

| Medan Cloudflare Pages | Nilai Tepat |
| --- | --- |
| **Project name** | `mudah-rph` |
| **Root directory** | `mudah-rph/frontend` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |

3. Tambah **Environment variables (Production)**:
   * `NODE_VERSION` = `22.14.0`
   * `VITE_API_URL` = `https://mudah-rph-api.onrender.com` *(gantikan dengan URL Render sebenar kamu, **tanpa `/`** di hujung)*
4. Klik **Save and Deploy** → salin URL Pages (contoh: `https://mudah-rph.pages.dev`).

### Langkah 3: Sambung CORS & Supabase Site URL
1. Kembali ke **Render** → `Environment` → tukar `FRONTEND_ORIGIN` kepada:
   ```text
   https://mudah-rph.pages.dev,http://localhost:5173
   ```
   kemudian simpan & **Redeploy**.
2. Buka **Supabase** → `Authentication` → `URL Configuration` (`https://supabase.com/dashboard/project/rrtcglworwmeytfvbnys/auth/url-configuration`):
   * **Site URL:** `https://mudah-rph.pages.dev`
   * **Redirect URLs:** tambah `http://localhost:5173` dan `https://mudah-rph.pages.dev`
3. Buka `https://mudah-rph.pages.dev` dan uji lengkap: tukar `BM`/`EN`, Log Masuk, **Create** (Isi Contoh → Simpan), **Read**, **Update**, **Delete**, dan **Cetak / PDF**!

# Lesson Frontend — Guided React & Vite CRUD Client

Guided bootcamp frontend application from **Chapters 21–23**, demonstrating React components, custom hooks (`useRequest`), Vite API proxying, and full CRUD operations against the Chapter 15 FastAPI backend.

## Components

- `src/App.jsx` — Root state coordinator and CRUD lifecycle handlers.
- `src/components/CreateForm.jsx` & `EditForm.jsx` — Controlled forms for creating and updating records.
- `src/components/PostList.jsx` & `PostDetail.jsx` — Record listing and detail inspection views.
- `src/lib/api.js` & `src/hooks/useRequest.js` — Fetch wrapper and async request state hook.

## Running Locally

```bash
npm ci
npm run dev
```

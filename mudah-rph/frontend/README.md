# Mudah RPH — Frontend Web Client (React + Vite)

Bilingual (**Bahasa Melayu / English**) web client for **Mudah RPH**, built with **React 19**, **Vite 7**, **Tailwind CSS v4**, and **Lucide Icons**.

## Source Architecture

| Path | Responsibility |
| --- | --- |
| `src/App.jsx` | Application state, language switcher (`BM`/`EN`), session persistence, CRUD handlers, search/filter controls, and native `<dialog>` delete confirmation. |
| `src/components/AuthForm.jsx` | Bilingual welcome view and tabbed Sign In / Create Account form with password visibility toggle. |
| `src/components/RphForm.jsx` | Create & Edit lesson plan composer with 1-click sample template fill and status radio pills. |
| `src/components/RphList.jsx` | Status-accented lesson plan cards with View, Edit, and Delete actions. |
| `src/components/RphDetail.jsx` | Official printable lesson plan sheet with 1-click plain-text copy and `@media print` PDF layout. |
| `src/lib/api.js` | Fetch wrapper that attaches `Authorization: Bearer <token>` and reads `VITE_API_URL || '/api'`. |
| `src/lib/i18n.js` | Bahasa Melayu & English copy dictionary, subject translations, status labels, and sample templates. |
| `src/hooks/useRequest.js` | Request lifecycle hook managing `busy`, `error`, `message`, and duplicate-submit prevention. |

## Scripts

```bash
npm ci          # Install locked dependencies
npm run dev     # Start local dev server on http://127.0.0.1:5173 (proxies /api -> :8000)
npm run lint    # Run ESLint checks
npm run build   # Build production bundle into dist/
```

For production builds (e.g., Cloudflare Pages), set `VITE_API_URL` to the deployed FastAPI HTTPS base URL without a trailing slash (see `.env.example`).

# Production Readiness Checklist

## Current Production Shape

Completed:

- React + Vite + TypeScript frontend.
- Node.js + Express + TypeScript API.
- Resume-backed portfolio content.
- Project index and project detail pages.
- Animated AI assistant launcher and panel.
- Browser speech recognition and speech synthesis.
- Resume-aware chat fallback.
- Groq-backed assistant path when `GROQ_API_KEY` is present.
- Supabase schema SQL.
- Supabase seed SQL.
- API fallback if Supabase is missing, invalid, empty, or not seeded.
- CORS allowlist for local Vite origins.
- Health endpoints.
- Env doctor script.

## Required Before Real Public Launch

Run:

```bash
npm run doctor
npm run typecheck
npm run build
```

Fix every failed doctor check.

## Required External Setup

Supabase:

- Run `database/supabase-schema.sql`.
- Run `database/seed-ajay-portfolio.sql`.
- Confirm `/health/db` returns `connected: true`.

AI:

- Add `GROQ_API_KEY`.
- Optional later: add `OPENROUTER_API_KEY`.

Security:

- Replace `JWT_SECRET`.
- Replace `COOKIE_SECRET`.
- Never commit `.env`.

Voice:

- V1 browser voice works best in Chrome/Edge.
- Deepgram can be added later for cross-browser production STT.

## Final Local Verification

```txt
http://localhost:4000/health
http://localhost:4000/health/env
http://localhost:4000/health/db
http://localhost:4000/api/portfolio
http://127.0.0.1:5173
http://127.0.0.1:5173/projects
```

Expected:

```txt
/health -> status ok
/health/env -> key presence and URL shape
/health/db -> connected true after Supabase schema + seed
/api/portfolio -> profile + projects + experience + skills
```

## Known Honest Limitations

- Admin CMS screens are currently shell-level, not full CRUD.
- Calendar booking and email sending are not connected yet.
- RAG embeddings are seeded as text chunks but embeddings are not generated yet.
- Deepgram voice is not integrated yet.


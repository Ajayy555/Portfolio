# Dynamic AI Portfolio + Voice Agent

Premium portfolio, private CMS, document-aware AI assistant, voice-first chat, lead capture, meeting booking, and analytics.

## Stack

- Frontend: React + Vite + TypeScript
- Backend: Node.js + Express + TypeScript
- Realtime: Socket.io
- Database: Supabase Postgres
- Vector search: Supabase pgvector
- Styling: Tailwind CSS + Framer Motion
- AI: OpenRouter first, Groq fallback
- Embeddings v1: local Node embedding model with 384 dimensions
- Voice v1: Browser Web Speech API
- Assistant avatar: animated GIF/WebM/Lottie states
- Cache/rate limit: Upstash Redis

## Documentation

- [Main plan](plan.md)
- [Task list](docs/tasks.md)
- [Architecture](docs/architecture.md)
- [Setup guide](docs/setup.md)
- [Supabase keys guide](docs/supabase-keys.md)
- [Environment variables](docs/env.md)
- [API contract](docs/api.md)
- [Database schema](database/supabase-schema.sql)
- [Ajay portfolio seed](database/seed-ajay-portfolio.sql)
- [Production checklist](docs/production-readiness.md)
- [Deployment guide](docs/deploy.md)

## Local Development

```bash
npm install
npm run dev
```

Check readiness:

```bash
npm run doctor
npm run typecheck
npm run build
```

URLs:

```txt
Web: http://127.0.0.1:5173
API: http://localhost:4000
Health: http://localhost:4000/health
Portfolio API: http://localhost:4000/api/portfolio
```

## Build Order

1. Create Supabase project and run `database/supabase-schema.sql`.
2. Run `database/seed-ajay-portfolio.sql`.
3. Add Supabase keys to `.env`.
4. Build admin CMS.
5. Add document upload, chunking, embeddings, and RAG.
6. Add AI chat streaming.
7. Add voice mode.
8. Add lead capture, calendar booking, and email follow-up.

# Setup Guide

## 1. Required Accounts

Create these accounts:

- Supabase
- OpenRouter
- Groq
- Upstash
- Google Cloud Console
- Resend
- Vercel
- Render, Fly, or Railway

Optional later:

- Deepgram
- PostHog
- Sentry

## 2. Supabase Setup

1. Create a new Supabase project.
2. Open the Supabase SQL Editor.
3. Run the full SQL from `database/supabase-schema.sql`.
4. Run the seed SQL from `database/seed-ajay-portfolio.sql`.
5. Confirm the `vector` extension is enabled.
6. Create a private storage bucket named `knowledge-docs`.
7. Create a public storage bucket named `portfolio-media`.
8. Copy project API credentials into `.env`.

Required Supabase values:

```txt
SUPABASE_URL
SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Use the same values for:

```txt
VITE_SUPABASE_URL = SUPABASE_URL
VITE_SUPABASE_ANON_KEY = SUPABASE_ANON_KEY
```

Never expose `SUPABASE_SERVICE_ROLE_KEY` in frontend code.

Detailed key guide:

- [Supabase URL and Keys Guide](supabase-keys.md)

## 3. AI Keys

Create API keys for:

- OpenRouter: used as primary LLM gateway.
- Groq: used for fast fallback responses.

V1 embeddings should be local/free through Node, so no embedding API key is required at first.

## 4. Google Calendar

1. Create a Google Cloud project.
2. Enable Google Calendar API.
3. Create OAuth credentials.
4. Add backend callback URL.
5. Store refresh token securely in environment variables or encrypted database settings.

## 5. Email

Recommended v1: Resend.

Use Gmail API only if the assistant must send from a personal Gmail identity.

## 6. Voice

V1 voice uses browser Web Speech API:

- No API key required.
- Works best in Chromium-based browsers.
- Always keep text fallback.

Upgrade to Deepgram when reliable cross-browser realtime STT is required.

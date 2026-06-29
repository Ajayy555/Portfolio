# Dynamic AI Portfolio + Voice Agent

Production-Ready React + Express Architecture Blueprint  
Version: v2.0 - Cost-Optimized AI-First Plan  
Status: READY FOR DISCUSSION / IMPLEMENTATION  
Date: May 26, 2026  
Primary Goal: premium portfolio, autonomous voice assistant, lead capture, booking, admin CMS, document-aware AI  

---

## 1. Product Direction

Build a high-end public portfolio and private admin CMS with an embedded voice-first AI agent.

The site must impress all target audiences:

- Recruiters: clear proof of skill, resume-style facts, fast project discovery.
- Startup founders: product thinking, business outcomes, ability to ship.
- Clients/agencies: trust, polish, lead capture, meeting booking.
- Technical managers: architecture, code quality, stack depth, measurable impact.

The AI assistant is not a gimmick. It should behave like a personal representative who knows the portfolio, uploaded documents, projects, resume, experience, services, availability, and preferred tone.

---

## 2. Recommended Stack

### Final Recommendation

Use a TypeScript-first monorepo:

- Frontend: React + Vite + TypeScript
- Styling: Tailwind CSS + CSS variables + Framer Motion
- UI primitives: Radix UI + custom premium components
- Icons: lucide-react
- Backend: Express.js + TypeScript
- Realtime: Socket.io for streaming tokens and voice/chat status
- Database: Supabase Postgres
- Vector search: pgvector inside Supabase
- Auth: Supabase Auth for admin, JWT/httpOnly session for API protection
- Cache/rate limit: Upstash Redis
- File storage: Supabase Storage
- AI provider gateway: OpenRouter first, Groq as fallback/fast mode
- Agent framework: lightweight custom tool router first, LangChain.js only if complexity grows
- Voice STT/TTS v1: Browser Web Speech API
- Voice STT/TTS upgrade: Deepgram for reliable cross-browser production voice
- Booking: Google Calendar API
- Email: Resend free tier or Gmail API
- Deployment: Frontend on Vercel, backend on Render/Fly/Railway free or low-cost tier

This keeps the original MERN spirit, but replaces MongoDB + Pinecone with Supabase Postgres + pgvector to reduce services, cost, sync problems, and operational complexity.

---

## 3. Why Not Original MERN + Pinecone?

The original plan is powerful, but too service-heavy for a portfolio v1:

- MongoDB + Pinecone duplicates storage concerns.
- Pinecone is unnecessary at small and medium portfolio scale.
- LangChain AgentExecutor can add complexity before it adds value.
- Deepgram + Google TTS from day one creates API key and billing pressure.
- FingerprintJS has privacy and reliability concerns for identity.

Better approach:

- Store CMS data, leads, sessions, documents, chunks, embeddings, admin users, and analytics in Postgres.
- Use pgvector for RAG.
- Use browser-native voice first.
- Add paid-grade providers only when traffic or quality requires it.

---

## 4. Free / Almost-Free Service Map

| Need | Recommended | Why |
|---|---|---|
| Frontend hosting | Vercel Hobby | Free, excellent React/Vite deploys, CDN, previews |
| Backend hosting | Render / Fly / Railway | Works better for persistent Express + Socket.io than serverless |
| Database | Supabase Postgres | Auth, DB, storage, pgvector, dashboard in one place |
| Vector DB | Supabase pgvector | Avoid Pinecone cost and extra integration |
| Rate limiting | Upstash Redis | Serverless Redis, good free tier for small production |
| LLM | OpenRouter free models | Many free models behind one OpenAI-compatible API |
| Fast LLM fallback | Groq | Very fast inference, useful for assistant responsiveness |
| STT/TTS v1 | Web Speech API | Zero API cost, great demo path |
| STT/TTS pro | Deepgram | Better reliability, real production voice option |
| Email | Resend or Gmail API | Resend is cleaner for app emails, Gmail useful for personal follow-up |
| Booking | Google Calendar API | Required for real meeting booking |
| Analytics | PostHog free / custom DB events | Product analytics without building everything manually |

---

## 5. Architecture

### 5.1 Apps

Monorepo structure:

```txt
apps/
  web/              React + Vite public portfolio + admin UI
  api/              Express API + Socket.io + agent tools
packages/
  ui/               Shared UI components
  config/           Shared env/schema config
  types/            Shared TypeScript types
  agent/            Prompts, tool schemas, RAG pipeline
```

### 5.2 Public Routes

```txt
/                       Portfolio landing
/projects               Project gallery
/projects/:slug         Case study page
/experience             Timeline / proof
/services               Optional client-facing services
/contact                Lead capture + booking CTA
```

### 5.3 Private Routes

```txt
/admin                  Admin dashboard
/admin/projects         Project CMS
/admin/docs             Knowledge uploads
/admin/agent            Persona, tools, prompts, safety settings
/admin/leads            Captured leads
/admin/sessions         Conversations and memory
/admin/analytics        Events, conversion, assistant performance
```

---

## 6. Database Design

Use Supabase Postgres.

Core tables:

```txt
profiles
projects
project_media
experiences
skills
services
testimonials
knowledge_docs
knowledge_chunks
agent_config
visitors
sessions
messages
leads
appointments
analytics_events
tool_invocations
rate_limit_events
```

Important design notes:

- `knowledge_chunks.embedding vector(...)` stores document embeddings.
- `visitors` should use a privacy-conscious anonymous ID stored in localStorage/cookie.
- `sessions` link anonymous visitor memory across visits.
- `messages` keeps conversation history and summaries.
- `agent_config` controls persona, tone, tool permissions, CTA behavior, and fallback copy.
- `tool_invocations` logs every booking/email/lead action for debugging and trust.

---

## 7. AI Agent Design

### 7.1 Agent Responsibilities

The assistant should:

- Answer questions about portfolio, projects, skills, experience, uploaded docs, and services.
- Explain why the owner is a strong fit for a role or project.
- Capture lead details naturally.
- Suggest and book meetings.
- Send follow-up emails when allowed.
- Remember returning visitors.
- Prefer truthful, grounded answers over hype.
- Escalate unknowns instead of hallucinating.

### 7.2 AI Pipeline

```txt
User voice/text
  -> normalize input
  -> load session memory
  -> retrieve portfolio/doc context from pgvector
  -> classify intent
  -> call LLM with system prompt + context + tool schemas
  -> execute allowed tools if needed
  -> stream answer via Socket.io
  -> persist message, summary, analytics, tool logs
```

### 7.3 Tool Calls

Required tools:

```txt
search_knowledge
capture_lead
check_availability
book_meeting
send_followup_email
generate_why_hire_me
summarize_session
```

Tool safety:

- No booking without user confirmation.
- No email without explicit user approval.
- Never expose admin-only notes.
- Store every tool call result.
- Add fallback response if provider fails.

---

## 8. Voice-First Experience

### V1 Voice

Use browser Web Speech API:

- SpeechRecognition for voice input where supported.
- SpeechSynthesis for spoken responses.
- Text chat fallback always available.
- Push-to-talk button by default.
- Optional auto-listen mode after first user interaction.

This gives a free voice demo quickly.

### Production Voice Upgrade

Add Deepgram when needed:

- More reliable cross-browser STT.
- Better mobile support.
- Lower latency realtime streaming.
- Optional natural TTS voices.

Recommendation: build the voice interface with a provider abstraction:

```txt
VoiceProvider
  browserSpeechProvider
  deepgramProvider
```

That lets the UI stay the same when upgrading.

---

## 9. UI/UX Direction

Theme: Midnight Quantum + Bold Creative Agency.

Design principles:

- Dark, cinematic, high-contrast interface.
- Electric cyan, violet, white, and selective warm accent colors.
- Portfolio content must remain readable and recruiter-friendly.
- Use motion to show confidence, not distraction.
- AI assistant should feel like part of the brand, not a generic chat bubble.
- Case studies should prove thinking: problem, role, process, stack, result, impact.

Key sections:

```txt
Hero with identity, role, proof, and AI assistant entry
Featured work with premium case study cards
Interactive skill / stack constellation
Experience timeline
Proof metrics
AI-generated "Why hire me for this role?" panel
Lead capture + meeting booking
```

Admin UX:

- Dense, clean control-room style.
- No marketing fluff.
- Fast CRUD, document uploads, prompt editing, lead/session review.

---

## 10. API Design

Public:

```txt
GET /api/portfolio
GET /api/projects
GET /api/projects/:slug
POST /api/leads
```

Chat:

```txt
POST /api/chat/message
GET /api/chat/session
POST /api/chat/voice/transcript
```

Admin:

```txt
POST /api/admin/login
GET /api/admin/me
CRUD /api/admin/projects
CRUD /api/admin/experience
CRUD /api/admin/skills
CRUD /api/admin/docs
CRUD /api/admin/agent-config
GET /api/admin/leads
GET /api/admin/sessions
GET /api/admin/analytics
```

Socket.io events:

```txt
chat:token
chat:done
chat:error
tool:thinking
tool:executing
tool:result
voice:listening
voice:speaking
```

---

## 11. Implementation Phases

### Phase 1 - Premium Portfolio Foundation

- React + Vite + TypeScript app.
- Midnight Quantum design system.
- Public portfolio pages.
- Supabase schema.
- Admin auth.
- CMS for projects, experience, skills, about.

### Phase 2 - AI Chat + RAG

- Upload docs in admin.
- Extract text from PDF/Markdown/TXT.
- Chunk and embed docs.
- Store embeddings in pgvector.
- Chat API with streaming.
- Session memory and summaries.

### Phase 3 - Voice Assistant

- Browser speech input/output.
- Voice/text switch.
- Animated assistant avatar with idle, listening, thinking, speaking, success, and error states.
- Support GIF/WebM/Lottie avatar assets in v1, with a future path for audio-reactive animation.
- Assistant avatar/listening states.
- Transcript correction UX.
- Voice fallback for unsupported browsers.

### Phase 4 - Tools and Automation

- Lead capture.
- Google Calendar availability.
- Meeting booking with confirmation.
- Email follow-up.
- Tool invocation logs.

### Phase 5 - Analytics and Polish

- Admin analytics.
- Conversion tracking.
- Assistant quality logs.
- Rate limits.
- Security hardening.
- Performance optimization.

---

## 12. Required Accounts / API Keys

Create these first:

```txt
Supabase account
OpenRouter account and API key
Groq account and API key
Upstash account and Redis database
Google Cloud project for Calendar API
Resend account or Gmail API credentials
Vercel account
Render/Fly/Railway account for Express API
```

Optional later:

```txt
Deepgram account
PostHog account
Sentry account
```

---

## 13. TypeScript Decision

Use TypeScript everywhere.

Reason:

- Shared types between frontend and backend.
- Safer tool calling.
- Safer admin CMS forms.
- Easier refactoring as the agent grows.
- Better long-term architecture.

For this project, JavaScript would be faster for the first few hours but slower and riskier after the AI tools, admin CMS, voice, and booking features arrive.

---

## 14. Backend Decision

Use traditional Express, not serverless-only.

Reason:

- Socket.io is simpler with a long-running server.
- Voice/chat streaming is easier.
- Agent tool execution can run predictably.
- Background jobs for embeddings and summaries are easier.

Keep the frontend separately hosted on Vercel for speed and CDN.

---

## 15. High-Efficiency Structure

Build for maximum output with minimum services:

```txt
React/Vite handles all UI
Express handles API, streaming, and tools
Supabase handles DB, auth, storage, vector search
Upstash handles rate limit and short-lived cache
OpenRouter/Groq handle LLMs through one provider interface
Browser Speech handles free voice
Google Calendar/Resend handle actions
```

This is the most efficient v1 because it avoids:

- Separate CMS vendor.
- Separate vector database.
- Separate auth vendor.
- Paid voice dependency at launch.
- Premature LangChain complexity.

---

## 16. Main Risks

- Free LLM providers can change limits or reliability.
- Browser speech recognition is not equally supported everywhere.
- Calendar/email tool calls need careful confirmation UX.
- Long-term memory must be privacy-conscious.
- Admin prompt editing can break agent behavior if not validated.

Mitigations:

- Use provider abstraction for LLM and voice.
- Keep text chat fallback.
- Log every tool call.
- Summarize old sessions instead of storing endless raw memory.
- Add admin preview/testing before publishing agent prompt changes.

---

## 17. Final Recommended Build Order

1. Build premium public portfolio and design system.
2. Build admin CMS and Supabase schema.
3. Add AI chat with RAG over projects and uploaded docs.
4. Add browser voice interface.
5. Add lead capture.
6. Add calendar booking.
7. Add email follow-up.
8. Add analytics and quality dashboard.
9. Upgrade to Deepgram only if browser voice is not reliable enough.

---

## 18. Decision Summary

Approved direction:

- Keep React + Express.
- Use TypeScript.
- Use Supabase instead of MongoDB + Pinecone.
- Use pgvector for RAG.
- Use OpenRouter/Groq instead of Gemini-only.
- Use browser speech first, Deepgram later if needed.
- Use a private admin CMS from v1.
- Build an impressive voice-first AI demo, but with production-safe tool confirmations.

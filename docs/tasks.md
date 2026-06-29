# Build Task List

## Completed

- Create architecture and setup documentation.
- Create Supabase Postgres + pgvector schema.
- Create TypeScript monorepo structure.
- Add shared packages for config, types, and agent definitions.
- Scaffold Node.js + Express API.
- Add API health route.
- Add portfolio API with Supabase fallback data.
- Add lead capture API scaffold.
- Add chat API scaffold.
- Scaffold React + Vite frontend.
- Add Midnight Quantum landing page foundation.
- Add animated assistant widget shell.
- Add avatar states: idle, listening, thinking, speaking, success, error.
- Add resume-backed fallback portfolio data for Ajay Sood.
- Connect frontend to `/api/portfolio`.
- Render dynamic projects, experience, skills, and services sections.
- Add `/admin` control-room shell.
- Add `/projects` index route.
- Add `/projects/:slug` detail pages.
- Replace static widget replies with backend `/api/chat/message`.
- Add resume-aware scaffold chat responses.
- Add browser speech recognition input.
- Add browser speech synthesis output.
- Add animated CSS avatar face with rings, eyes, mouth, and waveform.
- Add Ajay resume-backed Supabase seed SQL.
- Add Groq-backed resume-aware assistant path.
- Add `/health/env` readiness endpoint.
- Add production doctor script.
- Add production readiness checklist.
- Add deployment guide.
- Repair local `.env` Supabase URL from JWT project ref.
- Generate strong local JWT and cookie secrets.
- Verify live Supabase profile and 4 project seed records.
- Add public lead capture form connected to `/api/leads`.
- Add admin lead retrieval endpoint.
- Verify Groq assistant response path.
- Verify live Supabase lead insert and clean test record.
- Upgrade assistant widget to voice-first call console.
- Add Start Call / End Call interaction.
- Add Voice Call / Text Chat mode switch with shared backend brain.
- Keep voice and text parity through the same `/api/chat/message` flow.
- Verify TypeScript typecheck.
- Verify production build.

## Next

- Replace manual route detection with React Router.
- Build admin login shell.
- Add Supabase auth integration.
- Run Supabase schema + seed in a real Supabase project.
- Add projects CMS CRUD.
- Add document upload UI.
- Add document processing and chunking.
- Add local 384-dimension embeddings.
- Store chunks in `knowledge_chunks`.
- Add pgvector RAG retrieval endpoint.
- Connect OpenRouter/Groq chat provider.
- Stream chat tokens through Socket.io.
- Upgrade speech provider abstraction for browser speech and Deepgram.
- Add GIF/WebM/Lottie avatar asset support.
- Add lead capture flow inside assistant widget.
- Add Google Calendar availability and booking confirmation.
- Add Resend/Gmail follow-up email tool.
- Add analytics dashboard.

## Avatar Widget Plan

V1:

- Use animated pulse avatar with state colors.
- Support asset map for GIF/WebM/Lottie files.
- Keep text fallback visible.
- Keep microphone button as push-to-talk.

V2:

- Sync speaking animation to TTS playback.
- Add audio-reactive animation intensity.
- Add configurable avatar assets from admin CMS.

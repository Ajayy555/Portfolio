# Architecture

## Goal

Build a production-ready portfolio that feels like a premium creative/engineering showcase and includes a voice-first AI assistant that can answer questions, understand uploaded documents, capture leads, book meetings, and remember returning visitors.

## System Shape

```txt
apps/web
  React + Vite + TypeScript
  Public portfolio
  Private admin CMS
  AI chat and voice UI

apps/api
  Node.js + Express + TypeScript
  Socket.io streaming
  Agent orchestration
  Tool execution
  Supabase access
  Upstash rate limits

packages
  ui
  types
  config
  agent
```

## Request Flow

```txt
Visitor opens site
  -> frontend creates anonymous visitor id
  -> portfolio data loads from API
  -> user talks or types to assistant
  -> API loads visitor/session memory
  -> API searches knowledge_chunks with pgvector
  -> API calls OpenRouter or Groq
  -> API streams tokens over Socket.io
  -> optional tool call runs after confirmation
  -> messages, analytics, leads, and tool logs persist to Postgres
```

## AI Agent

V1 should use a custom agent core instead of LangChain.

Reasons:

- Less complexity.
- Easier debugging.
- Full control over tool confirmation.
- Better fit for portfolio-specific workflows.

LangChain can be added later if the project needs complex graph workflows, multi-agent routing, or many document processing pipelines.

## Animated Assistant Avatar

The chat widget should include an animated avatar that makes the assistant feel live during interaction.

V1 states:

- idle
- listening
- thinking
- speaking
- success
- error

V1 asset support:

- animated GIF
- WebM
- Lottie JSON

The UI should expose a single `AvatarState` type so the visual asset can be replaced later without changing chat logic. A later upgrade can sync animation intensity to voice output or microphone input.

## Data Strategy

Supabase Postgres is the source of truth for:

- CMS content
- uploaded document metadata
- document chunks
- vector embeddings
- visitors
- sessions
- messages
- leads
- bookings
- analytics
- tool invocation logs

This avoids a separate CMS, vector database, auth provider, and analytics database for v1.

## Embeddings

Use a local/free embedding model in Node for v1.

Recommended:

```txt
Xenova/all-MiniLM-L6-v2
dimension: 384
```

The SQL schema uses:

```sql
embedding vector(384)
```

If we later switch to a paid/cloud embedding model, create a migration to change this dimension and re-embed all chunks.

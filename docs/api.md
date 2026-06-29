# API Contract

Base URL:

```txt
/api
```

## Public Portfolio

```txt
GET /portfolio
GET /projects
GET /projects/:slug
POST /leads
```

## Chat

```txt
POST /chat/session
GET /chat/session/:visitorId
POST /chat/message
POST /chat/why-hire-me
```

## Admin

```txt
GET /admin/me
GET /admin/dashboard

GET /admin/projects
POST /admin/projects
PATCH /admin/projects/:id
DELETE /admin/projects/:id

GET /admin/experiences
POST /admin/experiences
PATCH /admin/experiences/:id
DELETE /admin/experiences/:id

GET /admin/skills
POST /admin/skills
PATCH /admin/skills/:id
DELETE /admin/skills/:id

GET /admin/docs
POST /admin/docs
POST /admin/docs/:id/process
DELETE /admin/docs/:id

GET /admin/agent-config
PATCH /admin/agent-config

GET /admin/leads
GET /admin/sessions
GET /admin/analytics
GET /admin/tool-invocations
```

## Socket.io Events

Client emits:

```txt
chat:message
chat:cancel
voice:start
voice:stop
```

Server emits:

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

## Tool Confirmation Rules

The API must require explicit confirmation before:

- booking a meeting
- sending an email
- storing sensitive lead notes

The assistant can draft and suggest actions, but should not execute sensitive tools silently.


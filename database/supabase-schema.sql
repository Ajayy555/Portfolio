-- Dynamic AI Portfolio + Voice Agent
-- Supabase Postgres + pgvector schema
-- Run this file in Supabase SQL Editor.

create extension if not exists vector;
create extension if not exists pgcrypto;

create type public.project_status as enum ('draft', 'published', 'archived');
create type public.lead_status as enum ('new', 'qualified', 'contacted', 'booked', 'closed', 'spam');
create type public.message_role as enum ('user', 'assistant', 'system', 'tool');
create type public.session_status as enum ('active', 'closed', 'blocked');
create type public.tool_status as enum ('pending', 'confirmed', 'executing', 'success', 'failed', 'cancelled');
create type public.doc_status as enum ('uploaded', 'processing', 'ready', 'failed');

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid,
  display_name text not null,
  headline text,
  bio text,
  location text,
  email text,
  phone text,
  resume_url text,
  avatar_url text,
  social_links jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text,
  summary text,
  problem text,
  solution text,
  role text,
  impact text,
  tech_stack text[] not null default '{}',
  live_url text,
  repo_url text,
  cover_image_url text,
  featured boolean not null default false,
  status public.project_status not null default 'draft',
  sort_order int not null default 0,
  started_at date,
  completed_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  media_type text not null,
  url text not null,
  alt text,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  location text,
  summary text,
  highlights text[] not null default '{}',
  start_date date,
  end_date date,
  is_current boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  level int not null default 3 check (level between 1 and 5),
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  deliverables text[] not null default '{}',
  starting_price text,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  person_name text not null,
  person_title text,
  company text,
  quote text not null,
  avatar_url text,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.agent_config (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Portfolio Agent',
  persona_prompt text not null,
  behavior_rules text[] not null default '{}',
  enabled_tools text[] not null default array[
    'search_knowledge',
    'capture_lead',
    'check_availability',
    'book_meeting',
    'send_followup_email',
    'generate_why_hire_me'
  ],
  primary_model text,
  fallback_model text,
  temperature numeric(3,2) not null default 0.40,
  max_output_tokens int not null default 900,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.knowledge_docs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source_type text not null default 'upload',
  file_url text,
  mime_type text,
  status public.doc_status not null default 'uploaded',
  metadata jsonb not null default '{}'::jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  doc_id uuid references public.knowledge_docs(id) on delete cascade,
  source_table text,
  source_id uuid,
  chunk_index int not null default 0,
  title text,
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  embedding vector(384),
  created_at timestamptz not null default now()
);

create table public.visitors (
  id uuid primary key default gen_random_uuid(),
  anonymous_id text not null unique,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  traits jsonb not null default '{}'::jsonb,
  consent jsonb not null default '{}'::jsonb
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid references public.visitors(id) on delete set null,
  status public.session_status not null default 'active',
  title text,
  summary text,
  memory jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  last_message_at timestamptz,
  ended_at timestamptz
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  role public.message_role not null,
  content text not null,
  tool_name text,
  tool_call_id text,
  metadata jsonb not null default '{}'::jsonb,
  token_count int,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid references public.visitors(id) on delete set null,
  session_id uuid references public.sessions(id) on delete set null,
  name text,
  email text,
  phone text,
  company text,
  role text,
  budget text,
  timeline text,
  need_summary text,
  source text not null default 'assistant',
  status public.lead_status not null default 'new',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  visitor_id uuid references public.visitors(id) on delete set null,
  session_id uuid references public.sessions(id) on delete set null,
  calendar_event_id text,
  title text not null,
  description text,
  attendee_email text,
  start_time timestamptz not null,
  end_time timestamptz not null,
  timezone text not null default 'UTC',
  status text not null default 'pending',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tool_invocations (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references public.sessions(id) on delete cascade,
  message_id uuid references public.messages(id) on delete set null,
  tool_name text not null,
  status public.tool_status not null default 'pending',
  input jsonb not null default '{}'::jsonb,
  output jsonb not null default '{}'::jsonb,
  error_message text,
  requires_confirmation boolean not null default false,
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid references public.visitors(id) on delete set null,
  session_id uuid references public.sessions(id) on delete set null,
  event_name text not null,
  page_path text,
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.rate_limit_events (
  id uuid primary key default gen_random_uuid(),
  key text not null,
  action text not null,
  allowed boolean not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index projects_status_idx on public.projects(status);
create index projects_featured_idx on public.projects(featured);
create index project_media_project_id_idx on public.project_media(project_id);
create index experiences_sort_order_idx on public.experiences(sort_order);
create index skills_category_idx on public.skills(category);
create index knowledge_chunks_doc_id_idx on public.knowledge_chunks(doc_id);
create index visitors_anonymous_id_idx on public.visitors(anonymous_id);
create index sessions_visitor_id_idx on public.sessions(visitor_id);
create index messages_session_id_created_at_idx on public.messages(session_id, created_at);
create index leads_status_idx on public.leads(status);
create index leads_email_idx on public.leads(email);
create index appointments_start_time_idx on public.appointments(start_time);
create index tool_invocations_session_id_idx on public.tool_invocations(session_id);
create index analytics_events_event_name_idx on public.analytics_events(event_name);
create index analytics_events_created_at_idx on public.analytics_events(created_at);
create index rate_limit_events_key_created_at_idx on public.rate_limit_events(key, created_at);

-- ivfflat is useful after you have enough rows. For tiny datasets, sequential scan can be fine.
create index knowledge_chunks_embedding_idx
on public.knowledge_chunks
using ivfflat (embedding vector_cosine_ops)
with (lists = 100);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

create trigger experiences_set_updated_at
before update on public.experiences
for each row execute function public.set_updated_at();

create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

create trigger agent_config_set_updated_at
before update on public.agent_config
for each row execute function public.set_updated_at();

create trigger knowledge_docs_set_updated_at
before update on public.knowledge_docs
for each row execute function public.set_updated_at();

create trigger leads_set_updated_at
before update on public.leads
for each row execute function public.set_updated_at();

create trigger appointments_set_updated_at
before update on public.appointments
for each row execute function public.set_updated_at();

create or replace function public.match_knowledge_chunks(
  query_embedding vector(384),
  match_count int default 8,
  similarity_threshold float default 0.35
)
returns table (
  id uuid,
  doc_id uuid,
  title text,
  content text,
  metadata jsonb,
  similarity float
)
language sql
stable
as $$
  select
    knowledge_chunks.id,
    knowledge_chunks.doc_id,
    knowledge_chunks.title,
    knowledge_chunks.content,
    knowledge_chunks.metadata,
    1 - (knowledge_chunks.embedding <=> query_embedding) as similarity
  from public.knowledge_chunks
  where knowledge_chunks.embedding is not null
    and 1 - (knowledge_chunks.embedding <=> query_embedding) >= similarity_threshold
  order by knowledge_chunks.embedding <=> query_embedding
  limit match_count;
$$;

create or replace function public.get_public_portfolio()
returns jsonb
language sql
stable
as $$
  select jsonb_build_object(
    'profile', (select to_jsonb(p) from public.profiles p order by created_at asc limit 1),
    'projects', (
      select coalesce(jsonb_agg(to_jsonb(p) order by p.sort_order asc, p.created_at desc), '[]'::jsonb)
      from public.projects p
      where p.status = 'published'
    ),
    'experiences', (
      select coalesce(jsonb_agg(to_jsonb(e) order by e.sort_order asc, e.start_date desc), '[]'::jsonb)
      from public.experiences e
    ),
    'skills', (
      select coalesce(jsonb_agg(to_jsonb(s) order by s.sort_order asc, s.name asc), '[]'::jsonb)
      from public.skills s
    ),
    'services', (
      select coalesce(jsonb_agg(to_jsonb(sv) order by sv.sort_order asc), '[]'::jsonb)
      from public.services sv
    ),
    'testimonials', (
      select coalesce(jsonb_agg(to_jsonb(t) order by t.sort_order asc), '[]'::jsonb)
      from public.testimonials t
    )
  );
$$;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.experiences enable row level security;
alter table public.skills enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.agent_config enable row level security;
alter table public.knowledge_docs enable row level security;
alter table public.knowledge_chunks enable row level security;
alter table public.visitors enable row level security;
alter table public.sessions enable row level security;
alter table public.messages enable row level security;
alter table public.leads enable row level security;
alter table public.appointments enable row level security;
alter table public.tool_invocations enable row level security;
alter table public.analytics_events enable row level security;
alter table public.rate_limit_events enable row level security;

-- Public read policies for published portfolio content.
create policy "Public can read profiles"
on public.profiles for select
using (true);

create policy "Public can read published projects"
on public.projects for select
using (status = 'published');

create policy "Public can read project media"
on public.project_media for select
using (
  exists (
    select 1 from public.projects
    where projects.id = project_media.project_id
      and projects.status = 'published'
  )
);

create policy "Public can read experiences"
on public.experiences for select
using (true);

create policy "Public can read skills"
on public.skills for select
using (true);

create policy "Public can read services"
on public.services for select
using (true);

create policy "Public can read testimonials"
on public.testimonials for select
using (true);

-- Admin and server writes should go through the Express API using SUPABASE_SERVICE_ROLE_KEY.
-- Do not expose SUPABASE_SERVICE_ROLE_KEY in the frontend.

insert into public.agent_config (
  persona_prompt,
  behavior_rules,
  primary_model,
  fallback_model
) values (
  'You are a premium portfolio voice assistant. Be concise, truthful, helpful, and persuasive. Use provided portfolio and document context. Ask for confirmation before booking meetings or sending emails.',
  array[
    'Never invent portfolio facts.',
    'Use retrieved context when answering specific questions.',
    'Ask for missing lead details naturally.',
    'Do not book meetings or send emails without explicit confirmation.',
    'If unsure, say what you know and offer to connect the visitor.'
  ],
  'openrouter/free',
  'groq/fast'
);


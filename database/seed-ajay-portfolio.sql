-- Resume-backed seed data for Ajay Sood portfolio.
-- Run after database/supabase-schema.sql in Supabase SQL Editor.
-- This seed is idempotent for projects/services by slug and replaces profile by email.

delete from public.profiles
where email = 'ajaysood294@gmail.com';

insert into public.profiles (
  display_name,
  headline,
  bio,
  location,
  email,
  phone,
  social_links
) values (
  'Ajay Sood',
  'MERN Stack Developer building CRM dashboards, AI receptionist platforms, and realtime business systems',
  'Chandigarh-based MERN Stack Developer with 1.5+ years of professional product engineering experience at DesignersX. Works across React, Node.js, Express, REST APIs, JWT/RBAC, Socket.IO, Zustand, MongoDB, PostgreSQL, and MySQL, with a strong record of shipping admin dashboards, AI workflow panels, and secure multi-role SaaS features.',
  'Chandigarh, India',
  'ajaysood294@gmail.com',
  '+91-8054226467',
  jsonb_build_object(
    'linkedin', 'https://linkedin.com/in/ajay-sood-7b4637308',
    'phone_primary', '+91-8054226467',
    'phone_secondary', '+91-6239043696'
  )
);

insert into public.projects (
  slug,
  title,
  subtitle,
  summary,
  problem,
  solution,
  role,
  impact,
  tech_stack,
  featured,
  status,
  sort_order
) values
(
  'admin-crm-partner-dashboard',
  'Admin CRM & Partner Dashboard',
  'Enterprise operations dashboard for business and partner workflows',
  'Owned major parts of an enterprise CRM and partner dashboard used to manage business operations, partner data, multi-level roles, lead pipelines, and live operational workflows.',
  'The business needed one reliable operational hub where admins and partners could manage data, roles, pipeline visibility, and client activity without UI flicker or repeated network noise.',
  'Built production CRM modules, integrated realtime workflows, and designed a Zustand caching layer that stabilized the interface, reduced redundant API calls, and kept dashboard views consistent under active use.',
  'Junior MERN Stack Developer',
  'Eliminated critical UI flickering, improved perceived load performance, and helped ship the primary CRM/Partner Portal dashboard for active enterprise clients.',
  array['React.js', 'Node.js', 'MongoDB', 'Zustand', 'Socket.IO'],
  true,
  'published',
  10
),
(
  'ai-receptionist-service',
  'AI Receptionist Service',
  'Admin platform for AI agent configuration and call workflows',
  'Developed admin modules for an AI Receptionist platform where teams configure agent profiles, assign permissions, manage workflows, track call activity, and control operational follow-ups.',
  'Admins needed one control surface to manage AI agent profiles, permissions, calls, minutes, tickets, and call-control operations.',
  'Built CRUD flows, permissioned admin screens, backend call history logic, minutes calculation, automated ticket generation, and Telnyx WebRTC dialer control workflows.',
  'MERN Stack Developer',
  'Turned AI agent operations into a manageable dashboard experience with structured permissions, automated tracking, and call-control workflows.',
  array['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC', 'Telnyx'],
  true,
  'published',
  20
),
(
  'society-management-system',
  'Society Management System',
  'Secure multi-role SaaS backend for residential operations',
  'Designed backend architecture for a Society Management SaaS platform with JWT authentication, role-based access control, and secure multi-role check-in/check-out workflows.',
  'Residential operations required secure multi-role access and reliable check-in/check-out logic for sensitive resident and visitor data.',
  'Built JWT authentication middleware, fine-grained RBAC, and multi-role backend workflows with clean REST API boundaries.',
  'MERN Stack Developer Intern',
  'Protected sensitive data with zero reported security incidents across implemented auth/RBAC workflows.',
  array['React.js', 'Node.js', 'PostgreSQL', 'JWT', 'RBAC'],
  true,
  'published',
  30
),
(
  'foodeus-data-systems',
  'Foodeus Food Delivery Data Systems',
  'PostgreSQL/MySQL schema work for Madrid food delivery app',
  'Managed and optimized PostgreSQL/MySQL schemas for menu and category hierarchy retrieval in a Madrid-based food delivery application.',
  'Food delivery menus and categories needed efficient structured retrieval across relational data.',
  'Worked on schema organization and query-friendly data structures for menus and category hierarchies.',
  'MERN Stack Developer Intern',
  'Improved maintainability and retrieval efficiency for food delivery content structures.',
  array['PostgreSQL', 'MySQL', 'Node.js', 'REST APIs'],
  false,
  'published',
  40
)
on conflict (slug) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  summary = excluded.summary,
  problem = excluded.problem,
  solution = excluded.solution,
  role = excluded.role,
  impact = excluded.impact,
  tech_stack = excluded.tech_stack,
  featured = excluded.featured,
  status = excluded.status,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.experiences
where company in ('DesignersX Pvt Ltd', 'PCCS Logistics');

insert into public.experiences (
  company,
  role,
  location,
  summary,
  highlights,
  start_date,
  end_date,
  is_current,
  sort_order
) values
(
  'DesignersX Pvt Ltd',
  'Junior MERN Stack Developer',
  'Mohali',
  'Leading production CRM, partner dashboard, AI receptionist, sales Kanban, and realtime workflow development.',
  array[
    'Led end-to-end development of the primary Admin CRM and Partner Dashboard.',
    'Architected Zustand caching that resolved critical UI flickering and reduced redundant requests.',
    'Built AI Receptionist admin modules for agent profiles, permissions, and workflows.',
    'Engineered backend call tracking, minutes calculation, ticket generation, and Telnyx WebRTC call control.'
  ],
  '2025-04-01',
  null,
  true,
  10
),
(
  'DesignersX Pvt Ltd',
  'MERN Stack Developer Intern',
  'Mohali',
  'Built backend architecture, reusable React components, REST integrations, and database workflows across client projects.',
  array[
    'Designed JWT authentication middleware and RBAC for Society Management SaaS.',
    'Managed PostgreSQL/MySQL schemas for Foodeus food delivery application.',
    'Developed reusable React functional components with clean REST API integration.'
  ],
  '2024-10-01',
  '2025-03-31',
  false,
  20
),
(
  'PCCS Logistics',
  'Logistics Coordinator',
  'New Delhi',
  'Managed supply chain workflows and developed strong process, analytical, and stakeholder communication skills.',
  array[
    'Managed end-to-end supply chain workflows for 3 years.',
    'Built practical operational thinking that now supports product and dashboard work.'
  ],
  '2021-01-01',
  '2024-01-31',
  false,
  30
);

delete from public.skills;

insert into public.skills (name, category, level, featured, sort_order) values
('React.js', 'Frontend', 5, true, 10),
('Next.js', 'Frontend', 4, true, 20),
('Node.js', 'Backend', 5, true, 30),
('Express.js', 'Backend', 5, true, 40),
('REST API Design', 'Backend', 5, true, 50),
('MongoDB', 'Database', 4, true, 60),
('PostgreSQL', 'Database', 4, true, 70),
('MySQL', 'Database', 4, false, 80),
('JWT Authentication', 'Security', 5, true, 90),
('RBAC', 'Security', 5, true, 100),
('Zustand', 'State', 5, true, 110),
('Socket.IO', 'Realtime', 4, true, 120),
('Firebase Cloud Messaging', 'Realtime', 3, false, 130),
('Git/GitHub', 'Tools', 4, false, 140),
('Postman', 'Tools', 4, false, 150);

insert into public.services (
  slug,
  title,
  description,
  deliverables,
  featured,
  sort_order
) values
(
  'crm-dashboard-development',
  'CRM & Admin Dashboard Development',
  'Production-grade dashboards with role management, live data, clean CRUD, and performance-focused state handling.',
  array['React dashboard UI', 'Express REST APIs', 'JWT/RBAC', 'Realtime updates', 'Database integration'],
  true,
  10
),
(
  'ai-agent-admin-platforms',
  'AI Agent Admin Platforms',
  'Admin control panels for AI agent profiles, permissions, workflows, call logs, tickets, and lead operations.',
  array['Agent profile CRUD', 'Permission workflows', 'Call tracking', 'Lead workflows', 'Admin analytics'],
  true,
  20
)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  deliverables = excluded.deliverables,
  featured = excluded.featured,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.knowledge_chunks
where source_table in ('resume', 'projects');

delete from public.knowledge_docs
where title in ('Ajay Sood Resume', 'Portfolio Project Knowledge');

with resume_doc as (
  insert into public.knowledge_docs (title, source_type, mime_type, status, metadata)
  values (
    'Ajay Sood Resume',
    'seed',
    'text/markdown',
    'ready',
    jsonb_build_object('source_file', 'docs/resume.md')
  )
  returning id
)
insert into public.knowledge_chunks (
  doc_id,
  source_table,
  chunk_index,
  title,
  content,
  metadata
)
select
  resume_doc.id,
  'resume',
  0,
  'Professional Summary',
  'Ajay Sood is a MERN Stack Developer from Chandigarh with 1.5+ years of professional experience delivering production-grade web applications. Specialized in Node.js/Express.js backend architecture and React.js/Next.js frontend development. Work includes enterprise CRM dashboards, AI Receptionist platforms, Sales Kanban systems, JWT authentication, RBAC, Socket.IO, Zustand, MongoDB, PostgreSQL, and MySQL.',
  jsonb_build_object('section', 'summary')
from resume_doc
union all
select
  resume_doc.id,
  'resume',
  1,
  'Key Achievements',
  'Key achievements include eliminating production CRM UI flickering with Zustand caching, architecting and shipping the primary Admin CRM and Partner Portal Dashboard at DesignersX, and implementing JWT + RBAC across multiple production applications with zero reported security incidents.',
  jsonb_build_object('section', 'achievements')
from resume_doc;

with project_doc as (
  insert into public.knowledge_docs (title, source_type, mime_type, status, metadata)
  values (
    'Portfolio Project Knowledge',
    'seed',
    'text/plain',
    'ready',
    jsonb_build_object('source', 'database/seed-ajay-portfolio.sql')
  )
  returning id
)
insert into public.knowledge_chunks (
  doc_id,
  source_table,
  chunk_index,
  title,
  content,
  metadata
)
select
  project_doc.id,
  'projects',
  0,
  'Admin CRM & Partner Dashboard',
  'Admin CRM & Partner Dashboard: Ajay owned major parts of an enterprise CRM and partner dashboard used for business operations, partner data, multi-level roles, lead pipelines, and live workflows. He built production CRM modules, integrated realtime workflows, and designed a Zustand caching layer that stabilized the interface, reduced redundant API calls, and removed UI flickering.',
  jsonb_build_object('slug', 'admin-crm-partner-dashboard')
from project_doc
union all
select
  project_doc.id,
  'projects',
  1,
  'AI Receptionist Service',
  'AI Receptionist Service: Ajay developed admin modules where teams configure agent profiles, assign permissions, manage workflows, track calls, and control follow-ups. Work included CRUD flows, permissioned admin screens, call history tracking, minutes calculation, automated ticket generation, and Telnyx WebRTC dialer control workflows.',
  jsonb_build_object('slug', 'ai-receptionist-service')
from project_doc
union all
select
  project_doc.id,
  'projects',
  2,
  'Society Management System',
  'Society Management System: Ajay designed backend architecture for a SaaS platform with JWT authentication, role-based access control, and secure multi-role check-in/check-out workflows. The project protected sensitive resident and visitor data with zero reported security incidents.',
  jsonb_build_object('slug', 'society-management-system')
from project_doc
union all
select
  project_doc.id,
  'projects',
  3,
  'Foodeus Food Delivery Data Systems',
  'Foodeus: Ajay managed and optimized PostgreSQL/MySQL schemas for a Madrid-based food delivery application, focusing on efficient data retrieval for menus and category hierarchies.',
  jsonb_build_object('slug', 'foodeus-data-systems')
from project_doc;

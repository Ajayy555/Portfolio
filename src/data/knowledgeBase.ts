export interface KnowledgeChunk {
  id: string;
  topic: string;
  keywords: string[];
  summary: string;
  detailedText: string;
  spokenAnswer: string;
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  // 1. Professional Summary & Bio
  {
    id: "profile-summary",
    topic: "Professional Summary & Background",
    keywords: [
      "who is ajay", "about ajay", "profile", "summary", "introduce", "intro", "bio",
      "background", "overview", "candidate", "developer", "tell me about ajay"
    ],
    summary: "Ajay is a MERN Stack Developer with 1.5+ years of hands-on production experience building commercial SaaS.",
    detailedText: `Ajay — MERN Stack Developer
• Experience: 1.5+ years of hands-on production experience (1 year as Junior MERN Stack Developer + 6-month paid internship at DesignersX Pvt Ltd, Mohali) plus formal MERN Stack Training at Web Paint Technology, Mohali.
• Core Focus: Building production-grade SaaS products — customer-facing React/Next.js apps, admin dashboards, CRM systems, customer onboarding flows, and Node.js/Express backend APIs.
• Key Specializations: Role-Based Access Control (RBAC), JWT authentication, REST API design, real-time features with Socket.IO, third-party integrations (Telnyx, Twilio, Firebase, Google APIs, ElevenLabs, Retell AI, Groq, Stripe, Cloudinary), and Zustand client-side state/caching.
• Location: Chandigarh, India | Immediate Joiner (0-day notice).`,
    spokenAnswer: "Ajay is a Chandigarh-based MERN Stack Developer with 1.5 plus years of production experience at DesignersX, building AI voice receptionist SaaS platforms, multi-tenant CRMs, and real-time React and Node applications.",
  },

  // 1B. Contact Details, Phone, Email, WhatsApp, LinkedIn & GitHub
  {
    id: "contact-details",
    topic: "Contact Details & Social Links",
    keywords: [
      "contact", "contact detail", "contact details", "phone", "mobile", "number",
      "phone number", "mobile number", "whatsapp", "email", "mail", "gmail",
      "linkedin", "github", "reach", "call him", "connect", "portfolio link",
      "address", "where to contact", "how to contact", "sampark"
    ],
    summary: "Phone/WhatsApp: +91-8054226467 | Email: ajaysood.dev235@gmail.com | LinkedIn & GitHub available.",
    detailedText: `Ajay — Verified Contact Details:
• Phone / WhatsApp: +91-8054226467 (https://wa.me/918054226467)
• Email: ajaysood.dev235@gmail.com
• LinkedIn: https://linkedin.com/in/ajay-sood-7b4637308
• GitHub: https://github.com/Ajayy555
• Portfolio: https://portfolio-ajays.vercel.app
• Base Location: Chandigarh, India
• Resume PDF: Click "Download Resume" in the header or contact section to download Ajay_Resume_2026.pdf.
• Quick Inquiry: You can also send a direct message using the Contact Form at the bottom of this page!`,
    spokenAnswer: "You can reach Ajay on phone or WhatsApp at plus 9 1, 8 0 5 4 2 2 6 4 6 7, or email him at ajaysood dot dev 2 3 5 at gmail dot com. His LinkedIn and GitHub links are also available right here on the portfolio.",
  },

  // 1C. Complete Key Projects Overview (All Resume Projects)
  {
    id: "all-projects-overview",
    topic: "Key Projects Portfolio Overview",
    keywords: [
      "projects", "key projects", "all projects", "what has he built", "portfolio projects",
      "work done", "built", "apps", "applications", "products", "saas products"
    ],
    summary: "Built Rexpt Voice-AI Receptionist SaaS (Onboarding, Admin CRM, Partner Portal, Telephony), Society Management System, and Fodeus Food Delivery backend.",
    detailedText: `Ajay's Key Production Projects (From Resume):
1. Rexpt — Voice-AI Receptionist SaaS Platform (Node.js, Express, React, Next.js, MySQL, Socket.IO, Zustand, Telnyx, Twilio, Firebase):
   • Business Onboarding: Auto-fetched Google My Business details & Google Sign-In with contact sync.
   • Inbound Call-Handling: Telnyx & Twilio webhook pipeline verifying active plan minutes, merging with AI voice agents (ElevenLabs, Retell AI, Groq Llama), and deducting billable minutes on call end.
   • Real-time Alerts & State: Socket.IO in-app notifications, Firebase FCM push alerts, and encrypted Zustand + IndexedDB state persistence cutting redundant API calls.
   • Admin Dashboard & CRM: Drag-and-drop Kanban lead board, referral tracking, full user/agent CRUD, and live Socket.IO support ticket system.
   • Partner Portal: Temporary 2-hour AI demo agents, automated 7–14 day email drip campaign with server-linked open/view tracking & auto-cleanup, and login-gated international outbound VoIP dialer (Twilio/Telnyx).

2. Society Management System (Node.js, Express, MySQL, JWT, RBAC, React):
   • Built secure backend modules with JWT authentication, middleware route protection, fine-grained RBAC, MySQL schema design, and reusable React admin screens.

3. Fodeus — Food Delivery App (Madrid-based client) (MySQL, Node.js, REST APIs):
   • Worked on the backend fixing menu & category loading issues and optimizing API response reliability.`,
    spokenAnswer: "Ajay's key projects include Rexpt, a full Voice-AI Receptionist SaaS platform with an Admin CRM, Partner Portal, and Telnyx call-handling engine; a Society Management SaaS with role-based access control; and backend optimization for Fodeus, a Madrid-based food delivery app.",
  },

  // 1D. Third-Party Integrations, Voice-AI Stack & Developer Tools
  {
    id: "voice-ai-integrations",
    topic: "Voice-AI Stack, Integrations & Developer Tools",
    keywords: [
      "elevenlabs", "retell", "retell ai", "groq", "llama", "stripe", "cloudinary",
      "integrations", "third party", "third-party", "voice ai", "voice-ai", "payment",
      "google maps", "google calendar", "google oauth", "postman", "claude code",
      "redux toolkit", "recharts", "fullcalendar", "ai tools", "support ticket"
    ],
    summary: "Integrated Telnyx, Twilio, ElevenLabs, Retell AI, Groq (Llama), Stripe, Cloudinary, Google APIs, Firebase FCM, Recharts, FullCalendar & Redux Toolkit.",
    detailedText: `Ajay's Production Integrations & Tooling (From Resume):
• Voice-AI & Telephony: Telnyx, Twilio, ElevenLabs (voice synthesis), Retell AI (conversational voice agents), Groq-hosted Llama models.
• Payments, Media & Cloud: Stripe payments, Cloudinary media management, Firebase Cloud Messaging (FCM).
• Google Ecosystem: Google Maps, Google Calendar, Google OAuth (Passport), Google Contacts, Google My Business auto-fetch.
• UI & State Libraries: Material UI, Tailwind CSS, React Router, Zustand, Context API, Redux Toolkit, Recharts, FullCalendar.
• Tools & AI-Assisted Workflow: Git, GitHub, Postman, VS Code, Claude Code, Antigravity IDE, Codex, npm/yarn.`,
    spokenAnswer: "Ajay has hands-on production integration experience with Telnyx, Twilio, ElevenLabs, Retell AI, Groq Llama models, Stripe, Cloudinary, Firebase Cloud Messaging, and Google Maps, Calendar, and OAuth APIs.",
  },

  // 1E. Web Paint Technology Industrial Training
  {
    id: "web-paint-training",
    topic: "MERN Stack Industrial Training — Web Paint Technology",
    keywords: [
      "web paint", "webpaint", "web paint technology", "industrial training", "training",
      "mern training", "august 2024", "september 2024"
    ],
    summary: "Completed formal MERN Stack Industrial Training at Web Paint Technology, Mohali (Aug 2024 – Sep 2024).",
    detailedText: `MERN Stack Industrial Training — Web Paint Technology, Mohali:
• Duration: Aug 2024 – Sep 2024.
• Focus: Completed formal MERN stack training covering MongoDB, Express.js, React.js, and Node.js.
• Outcomes: Built end-to-end CRUD applications, REST APIs, modern ES6+ JavaScript skills, and strong software engineering fundamentals that directly led to his paid internship and full-time role at DesignersX.`,
    spokenAnswer: "From August to September 2024, Ajay completed formal MERN stack industrial training at Web Paint Technology in Mohali, covering MongoDB, Express, React, and Node.js.",
  },

  // 1F. Resume Download & Complete Snapshot
  {
    id: "resume-snapshot",
    topic: "Complete Resume Summary & PDF Download",
    keywords: [
      "resume", "cv", "download resume", "pdf", "biodata", "full resume", "curriculum vitae"
    ],
    summary: "Download Ajay_Resume_2026.pdf directly from the portfolio header/contact section. 1.5+ yrs MERN experience, BCA (69%), Immediate Joiner.",
    detailedText: `Ajay — Full Resume Snapshot (Ajay_Resume_2026.pdf):
• Role: MERN Stack Developer (1.5+ Years Production Experience)
• Contact: +91-8054226467 | ajaysood.dev235@gmail.com | Chandigarh, India
• Experience:
  1. Junior MERN Stack Developer — DesignersX Pvt Ltd, Mohali (Apr 2025 – May 2026)
  2. MERN Stack Developer Intern (Paid) — DesignersX Pvt Ltd, Mohali (Oct 2024 – Mar 2025)
  3. MERN Stack Training — Web Paint Technology, Mohali (Aug 2024 – Sep 2024)
• Key Projects: Rexpt Voice-AI Receptionist SaaS (Onboarding, Admin CRM, Partner Portal, Telephony), Society Management System (JWT/RBAC), Fodeus Food Delivery App (Madrid).
• Education: BCA from Panjab University (69%) | Class XII IT (81%) | Class X (CGPA 7.8).
• Availability: Immediate Joiner | Expected CTC: ₹26,000 – ₹28,000/month.
• Download PDF: Click the "Resume" / "Download Resume" button on this portfolio page.`,
    spokenAnswer: "You can download Ajay's full PDF resume right from the Download Resume button on this page. He has 1.5 plus years of MERN stack experience at DesignersX, a BCA degree from Panjab University, and is available to join immediately.",
  },

  // 2. Compensation, Last CTC & Expected Salary
  {
    id: "salary-compensation",
    topic: "Current Salary, Expected CTC & Compensation",
    keywords: [
      "salary", "ctc", "compensation", "package", "expected", "current ctc", "kitna", 
      "kitni salary", "expected ctc", "rate", "remuneration", "pay", "money", "cost", 
      "18", "18k", "26", "28", "26k", "28k", "offer"
    ],
    summary: "Last CTC: ₹18,000/month (~₹2.16 LPA). Expected CTC: ₹26,000 – ₹28,000/month (~₹3.12 – ₹3.36 LPA).",
    detailedText: `Ajay's Compensation & CTC Breakdown:
• Last Drawn CTC at DesignersX: ₹18,000 per month (approx. ₹2.16 LPA).
• Expected CTC: ₹26,000 to ₹28,000 per month (approx. ₹3.12 – ₹3.36 LPA).
• Notice Period: Immediate Joiner (0 days notice).
• Value Justification: Brings 1.5+ years of verified production SaaS engineering experience. Zero ramp-up time for React 18, Node.js, Express, Socket.IO, and telephony integrations.
• Flexibility: Open to discussion based on growth potential, equity/bonuses, learning curve, and remote vs in-office setup.`,
    spokenAnswer: "Ajay's previous CTC at DesignersX was 18,000 rupees per month, and his expected CTC is 26,000 to 28,000 rupees per month. He is an immediate joiner and flexible for high-growth roles.",
  },

  // 3. Education & Academic Background
  {
    id: "education-academics",
    topic: "Education & Academic Qualifications",
    keywords: [
      "education", "degree", "college", "university", "bca", "school", "marks", 
      "percentage", "cgpa", "qualification", "studies", "graduate", "graduation", "panjab university"
    ],
    summary: "BCA from Panjab University (69%), Class XII in IT (81%), Class X (7.8 CGPA).",
    detailedText: `Ajay's Academic Background:
1. Bachelor of Computer Applications (BCA):
   • College: Post Graduate Govt. College, Sector-11, Panjab University, Chandigarh.
   • Duration: Aug 2017 – Oct 2020.
   • Score: 69%.
2. Senior Secondary (Class XII) – Information Technology:
   • School: Govt. Model Sr. Sec. School (GMSSS), Sector 22-A, Chandigarh.
   • Score: 81%.
3. Secondary Examination (Class X):
   • School: Govt. Model High School, Sector 25D / Sector 22-A, Chandigarh.
   • Score: CGPA 7.8.`,
    spokenAnswer: "Ajay holds a Bachelor of Computer Applications from Panjab University with 69%, a Class XII diploma in Information Technology with 81%, and a Class X CGPA of 7.8.",
  },

  // 4. Core Tech Stack Breakdown
  {
    id: "tech-stack-overview",
    topic: "Complete Technical Stack & Proficiencies",
    keywords: [
      "stack", "tech", "technologies", "skills", "tools", "languages", "frontend", 
      "backend", "frameworks", "libraries", "what do you use", "what stack"
    ],
    summary: "React 18, Next.js, Node.js, Express, TypeScript, MongoDB, MySQL, Zustand, Socket.IO, Telnyx, Twilio, Tailwind CSS.",
    detailedText: `Ajay's Comprehensive Technical Stack:
• Frontend: React.js (v18), Next.js (App Router, SSR, SSG), JavaScript (ES6+), TypeScript, Material UI, Tailwind CSS, React Router, Zustand, Context API, Recharts, FullCalendar, Framer Motion.
• Backend & APIs: Node.js, Express.js, RESTful APIs, Sequelize, Mongoose, JWT, RBAC, Passport/Google OAuth, Cron Jobs, Socket.IO.
• Databases: MySQL, MongoDB, PostgreSQL basics.
• Telephony & AI Integrations: Telnyx, Twilio, ElevenLabs, Retell AI, Groq (Llama), Google Maps/Calendar/OAuth/Contacts APIs, Firebase Cloud Messaging (FCM).
• Tools & DevOps: Git, GitHub, Postman, VS Code, Vite, Vercel, Render, npm/yarn.
• AI-Assisted Tooling: Claude Code, Antigravity IDE, Codex.`,
    spokenAnswer: "Ajay's core stack covers React 18, Next.js, Node.js, Express, TypeScript, MongoDB, MySQL, Zustand for state, Socket.IO for real-time events, and Telnyx telephony.",
  },

  // 5. Flagship Project: Rexpt AI Receptionist SaaS Ecosystem
  {
    id: "rexpt-ecosystem-overview",
    topic: "Rexpt AI Receptionist SaaS Ecosystem",
    keywords: [
      "rexpt", "receptionist", "ai receptionist", "rexpt project", "flagship", 
      "ai project", "saas", "telephony platform"
    ],
    summary: "Multi-portal voice-AI receptionist SaaS across customer onboarding, admin CRM, partner dashboard, and backend call handling.",
    detailedText: `Rexpt AI Receptionist SaaS Platform:
• Overview: A commercial voice-AI receptionist SaaS platform engineered across 3 production repositories:
  1. Customer Frontend & Onboarding Web App
  2. Admin CRM & Partner Portal Dashboard
  3. Node.js/Express Backend Call-Handling Engine
• Key Capabilities:
  - Answers inbound business phone calls using AI voice agents (Retell AI, ElevenLabs, Groq-hosted Llama).
  - Understands customer intents, queries, and business hours.
  - Automatically books appointments into Google Calendar.
  - Generates call summaries, transcripts, and triggers instant SMS/push notifications.`,
    spokenAnswer: "Rexpt is an AI Receptionist SaaS platform that handles inbound business calls via conversational voice AI, syncs calendar bookings, and gives clients full CRM analytics.",
  },

  // 6. Rexpt: Inbound Call-Handling Flow with Telnyx & Twilio
  {
    id: "rexpt-inbound-telephony",
    topic: "Inbound Call-Handling Architecture (Telnyx & Twilio)",
    keywords: [
      "inbound", "calls", "call handling", "telnyx", "twilio", "webhooks", "call flow", 
      "minute deduction", "call forwarding", "phone number", "telephony"
    ],
    summary: "Telnyx/Twilio webhook pipeline checking active plan minutes, merging calls with AI agents, and deducting minutes on completion.",
    detailedText: `Rexpt Inbound Call Handling Pipeline (Built by Ajay):
1. Call Arrival: When an inbound call hits the client's assigned phone number, Telnyx/Twilio dispatches an inbound webhook to Ajay's Express server.
2. Account & Plan Verification: Webhook handler checks whether the client's business agent has an active subscription plan and sufficient remaining call minutes in the database.
3. Call Merging: If verified, the server responds with instructions to merge the live audio stream with the third-party voice-AI agent provider.
4. Call End & Minute Deduction: When the call terminates, a final call-summary webhook arrives. Ajay's backend computes call duration, rounds billable minutes, deducts them from the client's quota, and saves the recording URL and transcript.`,
    spokenAnswer: "For inbound calls, Ajay built a webhook pipeline with Telnyx and Twilio that validates plan minutes, bridges the audio to the AI agent, and deducts minutes on call completion.",
  },

  // 7. Rexpt: Outbound VoIP Dialler
  {
    id: "rexpt-voip-dialer",
    topic: "Login-Gated International Outbound VoIP Dialer",
    keywords: [
      "voip", "dialer", "outbound", "outbound dialer", "international calls", 
      "make calls", "phone call dialer", "twilio dialer"
    ],
    summary: "Login-gated VoIP dialer built with Twilio and Telnyx for partners and internal sales teams to place international outbound calls.",
    detailedText: `Outbound VoIP Web Dialer:
• Part of a small engineering team that designed a browser-based VoIP dialer.
• Login-Gated Security: Access restricted to authorized internal sales representatives and tier-verified partner accounts via JWT and RBAC.
• Calling Engine: Built using Twilio WebRTC / Telnyx voice SDKs, allowing users to dial US, UK, and international numbers directly from their Chrome/Firefox browser without physical hardware.
• Telemetry & Logging: Automatically records call duration, timestamp, agent ID, and disposition tags directly into the sales CRM.`,
    spokenAnswer: "Ajay built a login-gated outbound VoIP dialer with Twilio and Telnyx that lets sales reps and partners make international business calls right from their browser.",
  },

  // 8. Rexpt: Google My Business Auto-Fetch & Onboarding
  {
    id: "rexpt-google-onboarding",
    topic: "Business Onboarding & Google My Business Auto-Fetch",
    keywords: [
      "onboarding", "google my business", "google sign in", "google contacts", 
      "signup", "fast setup", "business details", "contact sync", "wizard"
    ],
    summary: "Self-serve onboarding with Google My Business auto-fetch, contact sync, and Google OAuth, eliminating manual data entry.",
    detailedText: `Customer Onboarding & Business Intake Flow:
• Google My Business Auto-Fetch: Integrated Google Places/My Business APIs so that when a new customer types their company name, the app auto-populates address, phone, working hours, and website.
• Frictionless Setup: Cut manual onboarding time from 15 minutes to under 2 minutes for new sign-ups.
• Google Sign-In & Contact Sync: OAuth 2.0 integration allowing clients to import existing client contacts and calendar connections seamlessly.
• Post-Purchase Go-Live: 5-step interactive wizard guiding clients through phone number assignment, voice personality selection, and call-forwarding setup.`,
    spokenAnswer: "Ajay built Rexpt's customer onboarding flow with auto-fetched Google My Business details and Google Contacts sync, cutting signup friction down to under 2 minutes.",
  },

  // 9. Rexpt: 7-14 Day Drip Email Campaign & Demo Agents
  {
    id: "rexpt-partner-drip-campaign",
    topic: "Partner Demo Agents & 7–14 Day Automated Email Drip Engine",
    keywords: [
      "drip", "drip campaign", "email drip", "demo agent", "temporary agent", 
      "email tracking", "7 day", "14 day", "partner tooling"
    ],
    summary: "Partner tooling for 2-hour temporary demo agents, automated 7-14 day email drip campaigns with open tracking, and auto-cleanup.",
    detailedText: `Partner Sales Acceleration Tooling:
• Temporary Demo Agents: Built a feature allowing affiliate partners to generate instant 2-hour active demo voice agents assigned a temporary secondary phone number to pitch potential clients.
• Automated 7–14 Day Email Drip: Configured automated drip sequence with predefined HTML templates triggered via Node.js cron workflows.
• Open & View Tracking: Embedded pixel and redirect token tracking on the Node server to record email opens, link clicks, and demo engagement.
• Automated Lifecycle Cleanup: Automatically de-provisions secondary phone numbers and archives demo agents if the lead does not convert at the end of the trial period.`,
    spokenAnswer: "Ajay built partner tooling for generating 2-hour live demo agents and an automated 7-to-14 day email drip campaign with server-side open tracking and cleanup.",
  },

  // 10. Rexpt: Kanban Lead View & Referral Tracking
  {
    id: "rexpt-kanban-leads",
    topic: "Admin CRM Kanban Lead View & Referral Engine",
    keywords: [
      "kanban", "leads", "drag and drop", "sales crm", "referral", "affiliate", 
      "partner tracking", "crud", "sales pipeline"
    ],
    summary: "Drag-and-drop Kanban sales board tracking referral vs free sign-ups, affiliate commissions, and full CRUD for users/agents.",
    detailedText: `Admin CRM & Sales Kanban Board:
• Drag-and-Drop Pipeline: Built an interactive Kanban view for the admin dashboard where leads move through stages (New, Demo Given, Follow-Up, Converted, Churned).
• Source Tracking: Clearly badges whether each lead arrived through an affiliate partner referral or organic free sign-up.
• Referral System: Tracks unique referral tokens, records commissions for affiliate partners, and links sign-ups to partner hierarchies.
• Full CRUD Engine: Complete administration for creating, modifying, suspending, and inspecting users, businesses, and AI receptionist agents.`,
    spokenAnswer: "Ajay built the admin dashboard's drag-and-drop Kanban board for managing sales leads, complete with referral source badges and full user-agent administration.",
  },

  // 11. Rexpt: Real-Time Notifications (Socket.IO + Firebase FCM)
  {
    id: "rexpt-realtime-notifications",
    topic: "Real-Time Notifications (Socket.IO & Firebase FCM)",
    keywords: [
      "socket", "socket.io", "notifications", "firebase", "fcm", "push notifications", 
      "real time", "realtime", "instant updates"
    ],
    summary: "Instant in-app notification engine with Socket.IO and mobile/browser push alerts via Firebase Cloud Messaging.",
    detailedText: `Real-Time Event & Alert System:
• In-App Live Events: Connected Socket.IO rooms partitioned by user ID and business ID. When a support ticket is raised or an inbound call is logged, user screens update in real time without refreshing.
• Push Notifications: Integrated Firebase Cloud Messaging (FCM) to deliver background push notifications to client browsers and mobile apps when important voice agent milestones or missed calls occur.
• Support Ticket Desk: Real-time ticket dispatch so raised client support inquiries appear instantly on the admin desk.`,
    spokenAnswer: "Ajay implemented real-time in-app alerts using Socket.IO and background push notifications with Firebase FCM for leads, calls, and support tickets.",
  },

  // 12. State Management: Zustand Caching & 35% Re-Render Fix
  {
    id: "state-management-zustand",
    topic: "State Architecture: Zustand, IndexedDB & 35% Render Fix",
    keywords: [
      "zustand", "redux", "state", "flicker", "flickering", "re-render", 
      "indexeddb", "caching", "cache", "performance", "optimization"
    ],
    summary: "Eliminated CRM dashboard UI flickering and reduced re-renders by 35% using Zustand selector stores and IndexedDB persistence.",
    detailedText: `Zustand State Architecture & Performance Victory:
• The Problem: In the DesignersX enterprise CRM, deeply nested React Context caused full-page re-renders and visible UI flickering on every status or notification update.
• Ajay's Engineering Solution:
  1. Converted global state into atomic Zustand stores.
  2. Implemented strict selector hooks (e.g. useStore(state => state.notificationCount)) so components only render when their specific data changes.
  3. Client Persistence: Persisted notification counts, call tallies, and active agent details in IndexedDB and localStorage (encrypted) for instantaneous page loads.
• Results: Cut redundant network calls by 40%, eliminated dashboard UI flickering, and reduced overall component re-renders by 35%.`,
    spokenAnswer: "Ajay replaced heavy Context re-renders with Zustand's atomic selector stores and IndexedDB caching, eliminating UI flickering and cutting re-renders by 35%.",
  },

  // 13. Project: Society Management SaaS Platform
  {
    id: "project-society-management",
    topic: "Society Management SaaS Platform",
    keywords: [
      "society", "society management", "residential", "residents", "maintenance", 
      "staff", "gatekeeper", "guard", "internship project", "rbac"
    ],
    summary: "Multi-role residential operations SaaS with JWT route protection, fine-grained RBAC, and MySQL operational schemas.",
    detailedText: `Society Management SaaS Platform (Built during DesignersX tenure):
• Scope: Enterprise residential community platform managing residents, visitor logs, maintenance ticketing, and staff gate permissions.
• Security & RBAC: Built route-level access control middleware in Node.js/Express enforcing strict permissions for Resident, Admin, and Security Guard roles.
• Database Schema: Designed normalized MySQL schemas for flats, residents, maintenance fees, operational workflows, and vehicle logs.
• UI Components: Built reusable React admin tables with pagination, search, and status toggles.`,
    spokenAnswer: "Ajay developed secure backend modules and MySQL schemas for a Society Management SaaS platform, implementing route-level RBAC for residents, admins, and guards.",
  },

  // 14. Project: Foodeus (Madrid Food Delivery Platform)
  {
    id: "project-fodeus-delivery",
    topic: "Foodeus: Madrid-Based Food Delivery Application",
    keywords: [
      "foodeus", "fodeus", "food delivery", "madrid", "spain", "sql query", 
      "mysql optimization", "menu loading", "client app"
    ],
    summary: "Optimized MySQL/PostgreSQL queries and backend APIs for a Madrid food delivery app, accelerating menu retrieval by 40%.",
    detailedText: `Foodeus Client Application (Madrid, Spain):
• Context: High-traffic food delivery platform connecting Madrid restaurants with customers.
• Challenges: Slow menu category loading, checkout API latency, and database query bottlenecks during peak meal hours.
• Ajay's Contributions:
  - Diagnosed slow relational queries across restaurant menus, modifiers, and cart items.
  - Added indexed lookups and restructured joins in MySQL/PostgreSQL.
  - Refactored Express controllers to return lean JSON payloads, accelerating menu retrieval speeds by ~40% and enhancing API reliability.`,
    spokenAnswer: "For Foodeus, a Madrid food delivery app, Ajay optimized relational SQL queries and refactored Express endpoints, boosting menu loading speeds by 40%.",
  },

  // 15. Frontend Deep Dive (React 18, Next.js, TypeScript)
  {
    id: "tech-frontend-deepdive",
    topic: "Frontend Deep Dive: React 18, Next.js & TypeScript",
    keywords: [
      "react", "react.js", "next.js", "typescript", "frontend skills", "hooks", 
      "material ui", "tailwind", "recharts", "fullcalendar"
    ],
    summary: "Expertise in React 18, Next.js App Router, strict TypeScript typing, Tailwind CSS, Recharts analytics, and FullCalendar.",
    detailedText: `Ajay's Frontend Engineering Proficiency:
• React 18: Custom hooks for API extraction, React.memo for render control, useCallback/useMemo for referential stability, and Error Boundaries.
• Next.js: App router, Server-Side Rendering (SSR) for SEO-sensitive pages, Static Site Generation (SSG), dynamic routes, and API proxying.
• TypeScript: Strictly typed props, interfaces, generics, discriminated unions for state types, and zero reliance on 'any'.
• UI & Visualization: Tailwind CSS for bespoke design systems, Material UI for complex tables, Recharts for CRM analytics, and FullCalendar for appointment scheduling.`,
    spokenAnswer: "On the frontend, Ajay builds with React 18, Next.js App Router, strictly-typed TypeScript, Tailwind CSS, Recharts for charts, and FullCalendar for scheduling.",
  },

  // 16. Backend Deep Dive (Node.js, Express, Sequelize, Mongoose)
  {
    id: "tech-backend-deepdive",
    topic: "Backend Deep Dive: Node.js, Express & ORM/ODM",
    keywords: [
      "node", "nodejs", "express", "backend skills", "sequelize", "mongoose", 
      "jwt", "rest api", "cron jobs", "passport"
    ],
    summary: "Clean MVC architecture, Sequelize (MySQL) and Mongoose (MongoDB), JWT auth, custom middlewares, and cron scheduling.",
    detailedText: `Ajay's Backend Engineering Architecture:
• Node.js & Express: Asynchronous non-blocking architecture, modular route-controller-service layers, centralized error-handling middlewares.
• ORM & ODM: Sequelize for structured MySQL relational schemas, transactions, and foreign key relations; Mongoose for flexible MongoDB document modeling and indexing.
• Authentication & Security: JWT tokens with secure cookie/header storage, Passport Google OAuth, bcrypt hashing, CORS configuration, and RBAC middleware.
• Cron Jobs & Automation: Automated background workers for email drip sequences, subscription minute resets, and demo agent cleanup.`,
    spokenAnswer: "Ajay builds modular Node.js and Express backends using Sequelize for MySQL, Mongoose for MongoDB, JWT security, and scheduled cron workers.",
  },

  // 17. Databases: MongoDB & MySQL Comparison
  {
    id: "tech-databases-deepdive",
    topic: "Databases: MongoDB vs MySQL Production Usage",
    keywords: [
      "database", "databases", "mongodb", "mysql", "sql", "nosql", "aggregation", 
      "joins", "foreign keys", "schema design"
    ],
    summary: "Production mastery of both MongoDB (aggregation, flexible docs) and MySQL (relational normalization, foreign keys, indexing).",
    detailedText: `Ajay's Database Mastery:
• MongoDB: Document modeling for dynamic agent configurations, knowledge base text blocks, user activity logs, and complex aggregation pipelines ($match, $group, $lookup).
• MySQL: Relational normalization for billing, users, business partnerships, role permissions, and order records with foreign key integrity.
• Query Performance: Indexes frequently queried fields (user_id, status, phone_number) to ensure sub-10ms database lookup times under concurrent load.`,
    spokenAnswer: "Ajay uses MongoDB for dynamic agent knowledge bases and call logs, and MySQL for relational business structures, billing records, and permissions.",
  },

  // 18. DesignersX Tenure, Industrial Training & Honors
  {
    id: "designersx-tenure-awards",
    topic: "Work Experience, Industrial Training & Excellence Awards",
    keywords: [
      "designersx", "web paint", "web paint technology", "industrial training", "training",
      "awards", "recognition", "shield", "achievement", "company", 
      "honors", "work experience", "tenure"
    ],
    summary: "1.5+ years at DesignersX (Apr 2025 - Jun 2026, Oct 2024 - Mar 2025 intern) plus MERN Stack Industrial Training at Web Paint Technology (Aug 2024 - Sep 2024). Won 3 awards at DesignersX.",
    detailedText: `Work Experience & Training History:
• DesignersX Pvt Ltd, Mohali:
  - Junior MERN Stack Developer (Apr 2025 – Jun 2026)
  - MERN Stack Developer Intern (Oct 2024 – Mar 2025)
• Web Paint Technology, Mohali:
  - MERN Stack Industrial Training (Aug 2024 – Sep 2024)
  - Completed formal hands-on MERN stack training covering MongoDB, Express.js, React.js, and Node.js, building the foundation for full-stack software development.
• Key Honors & Awards Won at DesignersX:
  1. Outstanding Contribution Award: Recognized for resolving critical CRM UI flickering and delivering the Rexpt onboarding flow ahead of schedule.
  2. DSX Shield of Excellence: Awarded for architectural leadership in telephony webhook pipelines.
  3. Team Milestone Achievement: Honored for successful delivery of the multi-portal partner SaaS ecosystem.`,
    spokenAnswer: "Ajay started with formal MERN Stack industrial training at Web Paint Technology in Mohali, followed by an 18-month tenure at DesignersX where he shipped commercial SaaS products and won 3 excellence awards.",
  },

  // 19. Availability, Notice Period & Relocation
  {
    id: "availability-joining",
    topic: "Notice Period, Availability & Relocation",
    keywords: [
      "notice", "notice period", "join", "joining", "availability", "available", 
      "immediate", "relocate", "relocation", "remote", "onsite"
    ],
    summary: "Immediate Joiner (0 days notice). Open to Remote worldwide or relocation to Mohali, Chandigarh, Panchkula.",
    detailedText: `Ajay's Availability & Work Preferences:
• Notice Period: Immediate Joiner (0 days). Available to start on Day 1.
• Remote Readiness: Fully equipped home office with high-speed internet, dedicated workstation, and experience collaborating asynchronously across time zones.
• Relocation Options: Open to relocating for exciting full-time or hybrid opportunities in:
  - Chandigarh / Mohali / Panchkula (Current Base)
  - Noida / Gurgaon / Delhi NCR
  - Bengaluru / Pune / Hyderabad.`,
    spokenAnswer: "Ajay is an immediate joiner with zero notice period. He is available for remote roles globally or relocation to Mohali, panchkula.",
  },

  // 20. Problem Solving, Engineering Attitude & Why Hire
  {
    id: "engineering-attitude-why-hire",
    topic: "Engineering Philosophy & Why Hire Ajay",
    keywords: [
      "why hire", "why ajay", "strengths", "problem solving", "approach", 
      "give me a chance", "bet on me", "trial task", "coding challenge"
    ],
    summary: "High agency, fast execution, performance mindset, and welcomes trial coding tasks to prove value.",
    detailedText: `Why Bet on Ajay :
1. High Agency & Ownership: Doesn't wait for hand-holding. Takes features from Figma napkin sketches to live deployed code.
2. Fast Learner: Mastered Telnyx, Twilio, WebSockets, and Retell AI voice pipelines independently on commercial deadlines.
3. Performance Obsessed: Proactively identifies re-renders, slow database queries, and redundant network calls before users notice.
4. Open to Proof: Welcomes 1-week coding tasks or trial assignments — his motto: 'Give Me A Problem — I'll Ship The Solution.'`,
    spokenAnswer: "Ajay brings high agency and fast execution. He takes full ownership of features, learns new tech rapidly, and welcomes trial coding tasks to prove his impact.",
  },
];
// 
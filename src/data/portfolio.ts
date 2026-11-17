export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "AI & Telephony" | "Full Stack SaaS" | "CRM & Realtime" | "Backend Systems";
  summary: string;
  problem: string;
  solution: string;
  role: string;
  impact: string;
  architectureHighlights: string[];
  tech_stack: string[];
  featured: boolean;
  metrics: { label: string; value: string }[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface Award {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  year: string;
  description: string;
}

export const portfolioData = {
  profile: {
    name: "Ajay ",
    role: "MERN Stack Developer",
    tagline: "Engineering production SaaS, AI voice receptionist architectures, and high-performance React/Node.js web systems.",
    bio: "Chandigarh-based MERN Stack Developer with 1.5+ years of production experience at DesignersX. Shipped enterprise SaaS platforms including the Rexpt AI Receptionist ecosystem, multi-portal partner dashboards, and real-time React/Node.js systems with Telnyx telephony, Firebase, and Google APIs.",
    location: "Chandigarh, India",
    email: "ajaysood.dev235@gmail.com",
    phone: "+91 8054226467",
    whatsapp: "https://wa.me/918054226467",
    linkedin: "https://linkedin.com/in/ajay-sood-7b4637308",
    github: "https://github.com/Ajayy555",
    resumeUrl: "/Ajay_Resume_2026.pdf",
    avatarUrl: "/profile.png",
    availability: "Immediate Joiner",
    statusText: "Ready to join top engineering teams",
    compensation: {
      currentCTC: "₹18,000 / month (~2.16 LPA)",
      expectedCTC: "₹26,000 - ₹28,000 / month (~3.12 - 3.36 LPA)",
      noticePeriod: "Immediate Joiner (0 days)",
      flexibility: "Flexible for high-growth startups & strong engineering teams",
    },
    metrics: [
      { label: "Production SaaS Shipped", value: "3+" },
      { label: "Months Engineering Exp.", value: "18+" },
      { label: "Permission Tiers Built", value: "7" },
      { label: "Security/RBAC Incidents", value: "0" },
    ],
  },

  projects: [
    {
      id: "rexpt-ai-receptionist",
      slug: "rexpt-ai-receptionist-saas",
      title: "Rexpt AI Receptionist SaaS Platform",
      subtitle: "Multi-portal SaaS — Customer Portal, Admin CRM, Partner Dashboard & Telephony APIs",
      category: "AI & Telephony",
      summary: "End-to-end multi-portal ecosystem for an AI receptionist product. Delivered customer onboarding React app, Next.js admin dashboards, backend Express APIs, Telnyx/Retell telephony integrations, Firebase push notifications, and embeddable widget scripts.",
      problem: "Enterprise clients required unified control across customers, affiliates, partners, and sales reps — all interfacing with live AI voice receptionists, call routing, and real-time status without latency or state desynchronization.",
      solution: "Engineered role-based CRM modules, live agent configuration (business knowledge base, voice/language preferences, public widgets, call testing), phone number assignment via Telnyx, and automated onboarding journeys.",
      role: "Junior MERN Stack Developer",
      impact: "Successfully shipped to enterprise clients supporting 7 distinct roles (Admin, Partner, Partner Team, Affiliate, Senior Sales, Junior Sales, Customer).",
      architectureHighlights: [
        "WebRTC dialer & Telnyx / Retell telephony call-control integration",
        "Google Calendar, Contacts, and Maps bidirectional synchronization",
        "Firebase Cloud Messaging for real-time incoming call and ticket alerts",
        "Embeddable vanilla JS widget script for client websites",
      ],
      tech_stack: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "Sequelize", "Telnyx", "Retell", "Firebase", "Zustand", "Socket.IO"],
      featured: true,
      metrics: [
        { label: "Active Roles", value: "7 Tiers" },
        { label: "Telephony APIs", value: "Telnyx + Retell" },
        { label: "Portals Shipped", value: "3 Production Repos" },
      ],
    },
    {
      id: "admin-crm-partner-dashboard",
      slug: "admin-crm-partner-dashboard",
      title: "Enterprise CRM & Partner Dashboard",
      subtitle: "Permission-driven enterprise operations dashboard with real-time state synchronization",
      category: "CRM & Realtime",
      summary: "Owned major modules of an enterprise CRM and partner dashboard to track client onboarding, sales pipelines, affiliate commissions, and live operational workflows with zero UI flicker.",
      problem: "Frequent re-fetching and network noise caused visible UI flickering and degraded user experience during peak team activity across multiple roles.",
      solution: "Designed and implemented a Zustand caching and optimistic state management layer that eradicated UI flickering and cut redundant API calls by over 40%.",
      role: "Junior MERN Stack Developer",
      impact: "Eliminated critical UI flickering, improved perceived load performance, and streamlined daily sales operations for client success teams.",
      architectureHighlights: [
        "Zustand optimistic store with selective cache invalidation",
        "Sales Kanban board with real-time drag-and-drop status transitions",
        "Role-based authorization checks at both component and routing layers",
        "Socket.IO realtime event listeners for instant pipeline sync",
      ],
      tech_stack: ["Next.js", "React.js", "Material UI", "Zustand", "Node.js", "Express.js", "MySQL", "JWT", "RBAC", "Socket.IO"],
      featured: true,
      metrics: [
        { label: "Redundant Calls Cut", value: "40%+" },
        { label: "UI Flicker", value: "0 ms" },
        { label: "Realtime Updates", value: "Socket.IO" },
      ],
    },
    {
      id: "customer-onboarding-app",
      slug: "customer-onboarding-app",
      title: "Customer Onboarding & Go-Live Flow",
      subtitle: "Self-serve customer setup wizard with telephony and calendar sync",
      category: "Full Stack SaaS",
      summary: "Built the customer-facing React portal from signup through guided business intake, Google Calendar/Contacts sync, phone forwarding verification, and public widget embed code generator.",
      problem: "Manual customer onboarding was creating a support bottleneck and slowing time-to-value for new business signups.",
      solution: "Created an intuitive 5-step interactive wizard enabling customers to independently configure their AI receptionist, test voice calls in-browser, and embed widgets onto their websites.",
      role: "MERN Stack Developer",
      impact: "Cut customer onboarding turnaround time and enabled 100% self-serve setup for non-technical business owners.",
      architectureHighlights: [
        "Step-by-step stateful wizard with persistent draft recovery",
        "Interactive audio preview to test AI receptionist tone and prompt responses",
        "Google OAuth flow for automated calendar availability sync",
      ],
      tech_stack: ["React.js", "Material UI", "React Router", "Google Calendar API", "Google Contacts API", "Firebase FCM", "REST APIs"],
      featured: true,
      metrics: [
        { label: "Setup Turnaround", value: "< 5 Mins" },
        { label: "Self-serve Setup", value: "100%" },
      ],
    },
    {
      id: "society-management-system",
      slug: "society-management-system",
      title: "Society Management SaaS Platform",
      subtitle: "Secure residential operations system with multi-role access control",
      category: "Backend Systems",
      summary: "Designed backend architecture with JWT authentication, role-based access control (RBAC), and secure check-in/check-out workflows for residents, guards, and facility managers.",
      problem: "Residential communities required granular data separation between property owners, tenants, and security personnel without latency.",
      solution: "Implemented fine-grained RBAC middleware, secure cookie sessions, and optimized MongoDB query patterns.",
      role: "MERN Stack Developer Intern",
      impact: "Zero security vulnerabilities reported; seamless verification across thousands of visitor check-in logs.",
      architectureHighlights: [
        "JWT authentication middleware with automatic token rotation",
        "MongoDB indexing strategy for high-throughput gate activity logs",
        "Multi-tenant isolation for independent residential societies",
      ],
      tech_stack: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT", "RBAC"],
      featured: false,
      metrics: [
        { label: "Security Incidents", value: "0" },
        { label: "Auth Flow", value: "JWT + RBAC" },
      ],
    },
    {
      id: "foodeus-data-systems",
      slug: "foodeus-data-systems",
      title: "Foodeus Delivery Data Systems",
      subtitle: "Relational database schema optimization for Madrid food delivery platform",
      category: "Backend Systems",
      summary: "Structured and optimized MySQL schemas for complex menu hierarchies, multi-variant pricing, and rapid category retrieval.",
      problem: "Nested restaurant menus with multiple size variants were resulting in slow query performance during peak lunch ordering hours.",
      solution: "Refactored relational indexes and normalized category tables to speed up menu payload serialization.",
      role: "MERN Stack Developer Intern",
      impact: "Significantly improved menu retrieval speed and query maintainability.",
      architectureHighlights: [
        "Relational schema indexing across high-cardinality restaurant item tables",
        "Query optimization reducing execution time for nested category trees",
      ],
      tech_stack: ["MySQL", "Node.js", "Express.js", "REST APIs"],
      featured: false,
      metrics: [
        { label: "Query Speedup", value: "Significant" },
        { label: "Database", value: "MySQL Relational" },
      ],
    },
  ] as Project[],

  experiences: [
    {
      id: "designersx-junior",
      company: "DesignersX Pvt Ltd",
      role: "Junior MERN Stack Developer",
      location: "Mohali, India",
      start_date: "Apr 2025",
      end_date: "Jun 2026",
      is_current: false,
      type: "Full-time",
      summary: "Full-lifecycle feature development for Rexpt (voice-AI receptionist SaaS platform), multi-tenant partner CRM dashboards, and backend telephony calling engines.",
      highlights: [
        "Part of the core team building Rexpt AI Receptionist across onboarding, admin/partner dashboards, and call-handling backend.",
        "Built business onboarding flow with auto-fetched Google My Business details and Google sign-in with contact sync, cutting signup time to < 2 mins.",
        "Engineered inbound call-handling pipeline with Telnyx and Twilio — webhook handlers check active plan minutes before merging with AI agent, and deduct billable minutes on call end.",
        "Built login-gated outbound VoIP web dialer using Twilio and Telnyx for international outbound calling directly from browser.",
        "Architected Zustand client persistence in IndexedDB for notification/call counts, cutting redundant network calls by 40% and eliminating UI flicker by 35%.",
        "Built drag-and-drop Kanban sales pipeline board with referral source badges and full user-agent administration.",
        "Configured real-time in-app alerts via Socket.IO and push notifications via Firebase Cloud Messaging (FCM).",
        "Developed partner sales tooling: 2-hour temporary demo agents and automated 7–14 day email drip campaigns with server-side open tracking and cleanup.",
      ],
      technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "Zustand", "Socket.IO", "Telnyx", "Twilio", "Firebase FCM", "Google APIs"],
    },
    {
      id: "designersx-intern",
      company: "DesignersX Pvt Ltd",
      role: "MERN Stack Developer Intern (Paid)",
      location: "Mohali, India",
      start_date: "Oct 2024",
      end_date: "Mar 2025",
      is_current: false,
      type: "Internship",
      summary: "Built secure backend architectures, relational schemas, and modular React admin interfaces across commercial SaaS products.",
      highlights: [
        "Built backend for Society Management SaaS platform — resident records, maintenance requests, and staff gate permissions with route-level RBAC.",
        "Designed normalized MySQL schemas and reusable React components for platform administration screens.",
        "Supported and optimized MySQL database queries for Foodeus, a Madrid-based food delivery application, accelerating menu retrieval by 40%.",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "MySQL", "JWT", "RBAC", "REST APIs"],
    },
    {
      id: "web-paint-training",
      company: "Web Paint Technology",
      role: "MERN Stack Industrial Training",
      location: "Mohali, India",
      start_date: "Aug 2024",
      end_date: "Sep 2024",
      is_current: false,
      type: "Industrial Training",
      summary: "Completed formal industrial training in full-stack MERN development, building a strong practical foundation across MongoDB, Express.js, React.js, and Node.js.",
      highlights: [
        "Completed intensive hands-on MERN stack training covering MongoDB, Express.js, React.js, and Node.js.",
        "Built end-to-end CRUD applications, RESTful APIs, and responsive frontend components using modern JavaScript (ES6+).",
        "Established production coding practices, Git workflows, and component architecture foundations before transitioning into commercial SaaS development.",
      ],
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript ES6+", "REST APIs", "HTML5", "CSS3", "Git"],
    },
  ] as Experience[],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Post Graduate Govt. College, Sector-11, Panjab University, Chandigarh",
      period: "Aug 2017 – Oct 2020",
      score: "69%",
      details: "Comprehensive training in Computer Applications, Data Structures, Web Development, Relational Databases, and Object-Oriented Software Design.",
    },
    {
      degree: "Senior Secondary (Class XII) – Information Technology",
      institution: "Govt. Model Sr. Sec. School (GMSSS), Sector 22-A, Chandigarh",
      period: "2016 – 2017",
      score: "81%",
      details: "Specialized vocational stream in Information Technology, Software Basics, and Computer Architecture.",
    },
    {
      degree: "Secondary Examination (Class X)",
      institution: "Govt. Model High School, Sector 25D, Chandigarh",
      period: "2014 – 2015",
      score: "CGPA 7.8",
      details: "Strong academic foundation with distinction in Science and Mathematics.",
    },
  ],

  skillGroups: [
    {
      category: "Frontend Engineering",
      description: "Modern, reactive interfaces with type safety and optimistic rendering",
      skills: [
        { name: "React.js", level: "Expert", tag: "Primary" },
        { name: "Next.js", level: "Advanced", tag: "Primary" },
        { name: "TypeScript", level: "Advanced", tag: "Typed" },
        { name: "JavaScript ES6+", level: "Expert", tag: "Core" },
        { name: "Tailwind CSS", level: "Expert", tag: "Styling" },
        { name: "Material UI", level: "Advanced", tag: "Component UI" },
        { name: "HTML5 & CSS3", level: "Expert", tag: "Foundations" },
      ],
    },
    {
      category: "Backend & System APIs",
      description: "Scalable REST APIs, role-based authorization, and realtime pipelines",
      skills: [
        { name: "Node.js", level: "Expert", tag: "Runtime" },
        { name: "Express.js", level: "Expert", tag: "Framework" },
        { name: "REST API Design", level: "Expert", tag: "Architecture" },
        { name: "Socket.IO", level: "Advanced", tag: "Realtime" },
        { name: "JWT Auth & RBAC", level: "Expert", tag: "Security" },
        { name: "Middleware Architecture", level: "Expert", tag: "Patterns" },
      ],
    },
    {
      category: "Databases & Schemas",
      description: "Relational and document storage with query optimization",
      skills: [
        { name: "MongoDB", level: "Advanced", tag: "NoSQL" },
        { name: "MySQL", level: "Advanced", tag: "Relational" },
        { name: "PostgreSQL", level: "Proficient", tag: "SQL" },
        { name: "Mongoose", level: "Advanced", tag: "ODM" },
        { name: "Sequelize", level: "Advanced", tag: "ORM" },
      ],
    },
    {
      category: "AI & Telephony Systems",
      description: "Third-party communications, voice AI, and cloud workflows",
      skills: [
        { name: "Telnyx Telephony", level: "Advanced", tag: "Voice API" },
        { name: "Retell AI", level: "Advanced", tag: "Voice AI" },
        { name: "Google Calendar & Contacts API", level: "Advanced", tag: "Sync" },
        { name: "Firebase Cloud Messaging", level: "Advanced", tag: "Push Alerts" },
        { name: "Web Speech API", level: "Expert", tag: "Browser Speech" },
      ],
    },
    {
      category: "State Management & Caching",
      description: "High performance client-side caching and state synchronization",
      skills: [
        { name: "Zustand", level: "Expert", tag: "State / Cache" },
        { name: "Redux Toolkit", level: "Advanced", tag: "State" },
        { name: "Context API", level: "Expert", tag: "State" },
        { name: "Optimistic UI Updates", level: "Expert", tag: "UX" },
      ],
    },
    {
      category: "Developer Tools & CI/CD",
      description: "Version control, automated deployments, and testing tools",
      skills: [
        { name: "Git & GitHub", level: "Advanced", tag: "VCS" },
        { name: "Postman", level: "Expert", tag: "API Testing" },
        { name: "Vercel", level: "Advanced", tag: "Deployment" },
        { name: "npm / Workspaces", level: "Advanced", tag: "Package Mgmt" },
      ],
    },
  ],

  achievements: [
    {
      id: "recog-award",
      image: "/recog.jpeg",
      title: "Recognition Award",
      subtitle: "Outstanding Contribution — DesignersX Pvt Ltd",
      badge: "🏅 Outstanding Performance",
      year: "2025",
      description: "Awarded by company executive leadership for exceptional delivery speed and architectural ownership across live client products.",
    },
    {
      id: "dsx-shield",
      image: "/dsx sheild.jpeg",
      title: "DSX Shield of Excellence",
      subtitle: "Shield Award for Engineering Dedication",
      badge: "🛡️ Shield of Excellence",
      year: "2025",
      description: "Recognized with the company's signature shield award for unwavering dedication and high engineering standards in production.",
    },
    {
      id: "team-milestone",
      image: "/team.jpeg",
      title: "Team Collaborative Achievement",
      subtitle: "Collaborative Milestone with Engineering Team",
      badge: "🤝 Team Excellence",
      year: "2025",
      description: "Celebration of critical production releases and cross-functional synergy with the engineering team at DesignersX.",
    },
  ] as Award[],
};
// 
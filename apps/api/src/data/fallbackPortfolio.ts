import type { PortfolioPayload } from "@portfolio/types";

export const fallbackPortfolio: PortfolioPayload = {
  profile: {
    id: "ajay-sood-profile",
    display_name: "Ajay Sood",
    headline: "Full-Stack Developer building AI-integrated web apps, SaaS platforms, and production-grade React/Node.js systems",
    bio: "Chandigarh-based MERN Stack Developer with 1.5+ years shipping production SaaS products. Built the Rexpt AI Receptionist multi-portal SaaS — spanning customer onboarding React apps, Next.js admin dashboards, backend Node.js/Express APIs, Telnyx/Retell telephony, and public widget scripts. Strong in JWT/RBAC, Zustand, Socket.IO, Google APIs, Firebase, MySQL, MongoDB, and PostgreSQL.",
    location: "Chandigarh, India",
    email: "ajaysood294@gmail.com",
    avatar_url: null,
    social_links: {
      linkedin: "https://linkedin.com/in/ajay-sood-7b4637308",
      phone_primary: "+91-8054226467",
      phone_secondary: "+91-6239043696"
    }
  },
  projects: [
    {
      id: "rexpt-ai-receptionist-saas",
      slug: "rexpt-ai-receptionist-saas",
      title: "Rexpt AI Receptionist SaaS Platform",
      subtitle: "Multi-portal SaaS — customer app, admin CRM, partner dashboard, backend APIs",
      summary:
        "Built a full multi-portal SaaS ecosystem for an AI receptionist product. Delivered customer onboarding React app, Next.js admin & partner dashboards, Node.js/Express backend, Telnyx/Retell telephony integration, Firebase push notifications, Google Calendar/Contacts/Maps sync, and public embeddable widget scripts.",
      problem:
        "The product needed separate portals for customers, admins, partners, affiliate partners, and sales teams — all connected to the same AI receptionist backend with real-time data, call tracking, and multi-role permissions.",
      solution:
        "Built role-based CRM modules, agent lifecycle flows (business intake, knowledge base setup, voice/language settings, public widgets, call testing), phone number assignment, call forwarding, Telnyx/Retell telephony, and post-purchase go-live journeys — across three active production repositories.",
      role: "Junior MERN Stack Developer",
      impact:
        "Shipped to active enterprise clients with Admin, Partner, Partner Team, Affiliate Partner, Senior Sales, Junior Sales, and Customer roles all working across the same system.",
      tech_stack: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "Sequelize", "Socket.IO", "Telnyx", "Retell", "Firebase", "Zustand", "Google APIs"],
      live_url: null,
      repo_url: null,
      cover_image_url: null,
      featured: true,
      status: "published"
    },
    {
      id: "admin-crm-partner-dashboard",
      slug: "admin-crm-partner-dashboard",
      title: "Admin CRM & Partner Dashboard",
      subtitle: "Permission-driven enterprise operations dashboard with real-time workflows",
      summary:
        "Owned a multi-role admin CRM and partner dashboard used to manage business operations, partner data, lead pipelines, affiliate referrals, and live operational workflows — with JWT auth, encrypted permission storage, and realtime Socket.IO updates.",
      problem: "The business needed one reliable operational hub where admins, partners, and sales teams could manage data, roles, pipeline visibility, and client activity without UI flicker or repeated network noise.",
      solution:
        "Built production CRM modules, Sales Kanban, partner team/affiliate management, referral tracking, earnings, ticket system, and a Zustand caching layer that stabilized the interface and reduced redundant API calls.",
      role: "Junior MERN Stack Developer",
      impact:
        "Eliminated critical UI flickering, improved perceived load performance, and delivered the primary CRM/Partner Portal dashboard for active enterprise clients across seven user roles.",
      tech_stack: ["Next.js", "React.js", "Material UI", "Zustand", "Node.js", "Express.js", "MySQL", "Socket.IO", "JWT", "RBAC"],
      live_url: null,
      repo_url: null,
      cover_image_url: null,
      featured: true,
      status: "published"
    },
    {
      id: "customer-frontend-onboarding",
      slug: "customer-frontend-onboarding",
      title: "Customer Onboarding & Agent Setup App",
      subtitle: "React.js customer portal — signup, onboarding, go-live wizard, integrations",
      summary:
        "Created the full customer-facing React application for the AI receptionist product — from signup and fast setup through post-purchase onboarding, go-live wizard, Google Contact sync, phone number assignment, call forwarding setup, and public widget guide.",
      problem:
        "Customers needed a guided, multi-step journey to configure their AI receptionist — connecting their business data, assigning a phone number, setting up call forwarding, and going live with a public widget.",
      solution:
        "Built React.js onboarding flows, Google Calendar/Contacts integration, push notification setup with Firebase, payment-linked workflows, public call link generation, support ticket screens, and agent configuration pages.",
      role: "MERN Stack Developer",
      impact:
        "Delivered a complete customer journey from zero to a live AI receptionist — reducing manual onboarding effort and enabling self-serve setup for new business clients.",
      tech_stack: ["React.js", "Material UI", "React Router", "Google APIs", "Firebase", "Telnyx", "REST APIs"],
      live_url: null,
      repo_url: null,
      cover_image_url: null,
      featured: true,
      status: "published"
    },
    {
      id: "society-management-system",
      slug: "society-management-system",
      title: "Society Management System",
      subtitle: "Secure multi-role SaaS backend for residential operations",
      summary:
        "Designed backend architecture for a Society Management SaaS platform with JWT authentication, role-based access control, and secure multi-role check-in/check-out workflows.",
      problem:
        "Residential operations required secure multi-role access and reliable check-in/check-out logic for sensitive resident and visitor data.",
      solution:
        "Built JWT authentication middleware, fine-grained RBAC, and multi-role backend workflows with clean REST API boundaries.",
      role: "MERN Stack Developer Intern",
      impact: "Protected sensitive data with zero reported security incidents across implemented auth/RBAC workflows.",
      tech_stack: ["React.js", "Node.js", "PostgreSQL", "JWT", "RBAC"],
      live_url: null,
      repo_url: null,
      cover_image_url: null,
      featured: false,
      status: "published"
    },
    {
      id: "foodeus-data-systems",
      slug: "foodeus-data-systems",
      title: "Foodeus Food Delivery Data Systems",
      subtitle: "PostgreSQL/MySQL schema work for Madrid food delivery app",
      summary:
        "Managed and optimized PostgreSQL/MySQL schemas for menu and category hierarchy retrieval in a Madrid-based food delivery application.",
      problem: "Food delivery menus and categories needed efficient structured retrieval across relational data.",
      solution: "Worked on schema organization and query-friendly data structures for menus and category hierarchies.",
      role: "MERN Stack Developer Intern",
      impact: "Improved maintainability and retrieval efficiency for food delivery content structures.",
      tech_stack: ["PostgreSQL", "MySQL", "Node.js", "REST APIs"],
      live_url: null,
      repo_url: null,
      cover_image_url: null,
      featured: false,
      status: "published"
    }
  ],
  experiences: [
    {
      id: "designersx-junior-mern",
      company: "DesignersX Pvt Ltd",
      role: "Junior MERN Stack Developer",
      location: "Mohali",
      summary:
        "End-to-end development across the Rexpt AI Receptionist SaaS — customer React app, Next.js admin/partner dashboards, Node.js/Express APIs, telephony integrations, and real-time workflow systems.",
      highlights: [
        "Built multi-portal SaaS spanning customer onboarding, Admin CRM, Partner Dashboard, and backend APIs for AI receptionist setup.",
        "Integrated Telnyx/Retell telephony, Google Calendar/Contacts/Maps, Firebase Cloud Messaging, and public embeddable widget scripts.",
        "Architected Zustand caching layer that eliminated critical UI flickering and reduced redundant API requests.",
        "Implemented role-based CRM modules for Admin, Partner, Partner Team, Affiliate Partner, Senior Sales, Junior Sales, and Customer roles."
      ],
      start_date: "2025-04-01",
      end_date: null,
      is_current: true
    },
    {
      id: "designersx-intern",
      company: "DesignersX Pvt Ltd",
      role: "MERN Stack Developer Intern",
      location: "Mohali",
      summary:
        "Built backend architecture, reusable React components, REST integrations, and database workflows across client projects including Society Management SaaS and Foodeus food delivery app.",
      highlights: [
        "Designed JWT authentication middleware and RBAC for Society Management SaaS with secure multi-role check-in/check-out logic.",
        "Managed and optimized PostgreSQL/MySQL schemas for Foodeus, a Madrid-based food delivery application.",
        "Built reusable React functional components with clean REST API integration and route protection."
      ],
      start_date: "2024-10-01",
      end_date: "2025-03-31",
      is_current: false
    },
    {
      id: "pccs-logistics",
      company: "PCCS Logistics",
      role: "Logistics Coordinator",
      location: "New Delhi",
      summary:
        "Managed supply chain workflows and developed strong process ownership, analytical thinking, and stakeholder communication skills — which now directly supports product and dashboard work.",
      highlights: [
        "Managed end-to-end supply chain workflows across 3 years.",
        "Built operational discipline and business communication skills that translate directly to client-facing product engineering."
      ],
      start_date: "2021-01-01",
      end_date: "2024-01-31",
      is_current: false
    }
  ],
  skills: [
    { id: "react", name: "React.js", category: "Frontend", level: 5, featured: true },
    { id: "next", name: "Next.js", category: "Frontend", level: 4, featured: true },
    { id: "js", name: "JavaScript ES6+", category: "Frontend", level: 5, featured: true },
    { id: "mui", name: "Material UI", category: "Frontend", level: 4, featured: false },
    { id: "node", name: "Node.js", category: "Backend", level: 5, featured: true },
    { id: "express", name: "Express.js", category: "Backend", level: 5, featured: true },
    { id: "rest", name: "REST API Design", category: "Backend", level: 5, featured: true },
    { id: "sequelize", name: "Sequelize / Mongoose", category: "Backend", level: 4, featured: false },
    { id: "mongodb", name: "MongoDB", category: "Database", level: 4, featured: true },
    { id: "postgresql", name: "PostgreSQL", category: "Database", level: 4, featured: true },
    { id: "mysql", name: "MySQL", category: "Database", level: 4, featured: false },
    { id: "jwt", name: "JWT Authentication", category: "Security", level: 5, featured: true },
    { id: "rbac", name: "RBAC", category: "Security", level: 5, featured: true },
    { id: "zustand", name: "Zustand", category: "State", level: 5, featured: true },
    { id: "socketio", name: "Socket.IO", category: "Realtime", level: 4, featured: true },
    { id: "fcm", name: "Firebase Cloud Messaging", category: "Realtime", level: 3, featured: false },
    { id: "telnyx", name: "Telnyx / Retell", category: "Integrations", level: 4, featured: true },
    { id: "google-apis", name: "Google Calendar / Contacts / Maps", category: "Integrations", level: 4, featured: false },
    { id: "git", name: "Git / GitHub", category: "Tools", level: 4, featured: false },
    { id: "postman", name: "Postman", category: "Tools", level: 4, featured: false }
  ],
  services: [
    {
      id: "ai-web-app-development",
      slug: "ai-web-app-development",
      title: "AI-Integrated Web App Development",
      description: "Full-stack React/Node.js web apps with AI service integration — voice agents, call workflows, third-party APIs, and real-time data. From idea to production-deployed product.",
      deliverables: ["React / Next.js frontend", "Node.js / Express API", "AI agent integration", "Third-party API wiring", "Real-time Socket.IO"],
      starting_price: null,
      featured: true
    },
    {
      id: "saas-product-development",
      slug: "saas-product-development",
      title: "SaaS Product Engineering",
      description: "Multi-portal SaaS platforms with customer-facing apps, admin dashboards, partner portals, and backend APIs. JWT/RBAC, multi-role access, onboarding flows, and production-grade data handling.",
      deliverables: ["Multi-portal SaaS", "JWT / RBAC auth", "Admin CRM", "Customer onboarding", "Database design"],
      starting_price: null,
      featured: true
    },
    {
      id: "crm-dashboard-development",
      slug: "crm-dashboard-development",
      title: "CRM & Admin Dashboard Development",
      description: "Production-grade dashboards with role management, live data, clean CRUD, Zustand-powered performance, and realtime updates — built for real business workflows.",
      deliverables: ["React dashboard UI", "Express REST APIs", "JWT / RBAC", "Realtime updates", "Database integration"],
      starting_price: null,
      featured: false
    }
  ],
  testimonials: []
};

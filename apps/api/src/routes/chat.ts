import { Router } from "express";
import { ok } from "../lib/responses.js";
import { fallbackPortfolio } from "../data/fallbackPortfolio.js";
import { env } from "../env.js";
import { getSupabaseAdmin } from "../lib/supabase.js";

export const chatRouter = Router();

chatRouter.post("/message", async (req, res) => {
  const message = String(req.body?.message ?? "").trim();
  const sessionId = req.body?.session_id as string | undefined;
  const fingerprint = req.body?.fingerprint as Record<string, unknown> | undefined;
  
  // Extract client IP (handle reverse proxies like Cloudflare/Render)
  const xForwardedFor = req.headers ? req.headers["x-forwarded-for"] : undefined;
  const ipHeader = Array.isArray(xForwardedFor) ? xForwardedFor[0] : xForwardedFor;
  const socketIp = req.socket ? req.socket.remoteAddress : undefined;
  const rawIp = (ipHeader || socketIp || "").split(",")[0]?.trim() || "";
  const clientIp = rawIp === "::1" || rawIp === "::ffff:127.0.0.1" ? "127.0.0.1" : rawIp;

  // Augment fingerprint with IP and a fallback ID if the client failed to generate one
  const augmentedFingerprint = {
    ...(fingerprint ?? {}),
    ip: clientIp,
    id: fingerprint?.id || `ip_${clientIp.replace(/[^a-zA-Z0-9]/g, "_")}`
  };

  const fallbackReply = buildResumeAwareReply(message);

  let reply: string;
  let mode: string;

  if (env.GROQ_API_KEY && message) {
    reply = await tryGroqReply(message, fallbackReply);
    mode = "groq";
  } else {
    reply = fallbackReply;
    mode = "resume-scaffold";
  }

  // Save conversation to Supabase (fire-and-forget, don't block response)
  saveConversation(message, reply, sessionId, augmentedFingerprint).catch(() => {});

  return ok(res, {
    reply,
    mode,
    sources: ["docs/Ajay_Resume_2026.md", "apps/api/src/data/fallbackPortfolio.ts"]
  });
});

async function tryGroqReply(message: string, fallbackReply: string) {
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: env.GROQ_MODEL,
        temperature: 0.35,
        max_tokens: 520,
        messages: [
          {
            role: "system",
            content:
              "You are Ajay's portfolio AI assistant. Answer from the supplied resume facts only. Be concise, persuasive, and truthful — like a confident recruiter pitching Ajay. Keep replies under 3 sentences for voice mode. If asked about booking, scheduling, or contact details, provide his email (ajaysood294@gmail.com) and phone number (+91-8054226467)."
          },
          {
            role: "user",
            content: buildGroqContext(message)
          }
        ]
      })
    });

    if (!response.ok) {
      return fallbackReply;
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    return payload.choices?.[0]?.message?.content?.trim() || fallbackReply;
  } catch {
    return fallbackReply;
  }
}

function buildGroqContext(message: string) {
  return `
Visitor question:
${message}

Ajay resume facts (MERN Stack Developer — Chandigarh, India):

CURRENT ROLE:
- Junior MERN Stack Developer at DesignersX Pvt Ltd, Mohali — Apr 2025 to present.
- 1.5+ years total professional experience.

KEY PROJECT — Rexpt AI Receptionist SaaS Platform:
- Built a complete multi-portal SaaS ecosystem: customer-facing React app, Next.js admin CRM, partner dashboard, and Node.js/Express backend APIs.
- Integrated Telnyx & Retell for telephony/AI voice, Google Calendar/Contacts/Maps, Firebase Cloud Messaging, and public embeddable widget scripts.
- Delivered role-based modules for Admin, Partner, Partner Team, Affiliate Partner, Senior Sales, Junior Sales, and Customer roles.
- Agent lifecycle: business intake, knowledge base, voice/language/call settings, phone number assignment, call forwarding, go-live wizard.

OTHER PROJECTS:
- Customer Frontend Onboarding App — React.js, multi-step signup, post-purchase wizard, Google Contact sync, Firebase push, payment-linked flows.
- Admin CRM & Partner Dashboard — Next.js, Material UI, Zustand caching (fixed UI flickering), Sales Kanban, realtime Socket.IO.
- Society Management SaaS — JWT auth, RBAC, secure multi-role check-in/out logic.
- Foodeus food delivery app — MySQL schema optimization for Madrid-based client.

TECH STACK:
- Frontend: React.js, Next.js, JavaScript ES6+, Material UI, React Router, Zustand, Context API, Recharts, FullCalendar
- Backend: Node.js, Express.js, REST APIs, Sequelize, Mongoose, JWT, RBAC, Passport/Google OAuth, cron jobs, Socket.IO
- Databases: MySQL, MongoDB
- Integrations: Telnyx, Twilio, Retell, Google Maps/Calendar/OAuth/Contacts, Firebase Cloud Messaging
- Tools: Git, GitHub, Postman, VS Code

CONTACT:
- Email: ajaysood294@gmail.com
- Phone: +91-8054226467 / +91-6239043696
- LinkedIn: linkedin.com/in/ajay-sood-7b4637308
- Location: Chandigarh, India
`;
}

function buildResumeAwareReply(message: string) {
  const lower = message.toLowerCase();
  const profile = fallbackPortfolio.profile;
  const projects = fallbackPortfolio.projects;
  const rexpt = projects.find((p) => p.slug === "rexpt-ai-receptionist-saas");
  const crm = projects.find((p) => p.slug === "admin-crm-partner-dashboard");
  const onboarding = projects.find((p) => p.slug === "customer-frontend-onboarding");
  const society = projects.find((p) => p.slug === "society-management-system");

  if (!message) {
    return "Hi! I'm Ajay's portfolio AI. Ask me about his AI web app projects, MERN experience, React/Node.js work, integrations, or how to get in touch.";
  }

  if (lower.includes("hire") || lower.includes("why") || lower.includes("fit") || lower.includes("good")) {
    return `Ajay is a strong MERN-stack hire: he's shipped a complete multi-portal AI SaaS product (Rexpt) across customer React apps, Next.js admin dashboards, and Node.js APIs — with Telnyx/Retell telephony, Google API integrations, JWT/RBAC, Zustand caching, and Socket.IO realtime features — all in production at DesignersX.`;
  }

  if (lower.includes("rexpt") || lower.includes("receptionist") || lower.includes("ai saas") || lower.includes("multi-portal") || lower.includes("saas")) {
    return `${rexpt?.title}: ${rexpt?.summary} Key tech: ${rexpt?.tech_stack.join(", ")}.`;
  }

  if (lower.includes("crm") || lower.includes("dashboard") || lower.includes("kanban") || lower.includes("partner") || lower.includes("admin")) {
    return `${crm?.title}: ${crm?.summary} Impact: ${crm?.impact}`;
  }

  if (lower.includes("onboard") || lower.includes("customer") || lower.includes("wizard") || lower.includes("setup")) {
    return `${onboarding?.title}: ${onboarding?.summary} Built with ${onboarding?.tech_stack.join(", ")}.`;
  }

  if (lower.includes("telnyx") || lower.includes("retell") || lower.includes("call") || lower.includes("telephony") || lower.includes("voice")) {
    return `Ajay integrated Telnyx and Retell for AI voice telephony in the Rexpt platform — including call history tracking, minutes calculation, automated ticket generation, Telnyx WebRTC dialer flows, and call forwarding setup for customers.`;
  }

  if (lower.includes("google") || lower.includes("calendar") || lower.includes("firebase") || lower.includes("integration")) {
    return `Ajay wired Google Calendar, Contacts, Maps, and OAuth into the Rexpt customer app, plus Firebase Cloud Messaging for push notifications — all production-live integrations at DesignersX.`;
  }

  if (lower.includes("security") || lower.includes("jwt") || lower.includes("rbac") || lower.includes("auth")) {
    return `${society?.title}: ${society?.summary} Security approach: JWT authentication middleware, fine-grained RBAC, multi-role access — applied across multiple production projects with zero reported security incidents.`;
  }

  if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech") || lower.includes("know")) {
    return `Ajay's stack: React.js, Next.js, Node.js, Express.js, REST APIs, MySQL, MongoDB, JWT/RBAC, Zustand, Socket.IO, Firebase, Telnyx, Retell, Google APIs, Material UI, Sequelize, Mongoose, Git — all used in production.`;
  }

  if (lower.includes("contact") || lower.includes("email") || lower.includes("reach") || lower.includes("connect") || lower.includes("available") || lower.includes("phone") || lower.includes("number") || lower.includes("whatsapp") || lower.includes("call me") || lower.includes("mobile")) {
    return `You can reach Ajay at ${profile?.email ?? "ajaysood294@gmail.com"} or call/WhatsApp him at +91-8054226467. He's actively available and open to new opportunities — use the contact form or reach out directly.`;
  }

  if (lower.includes("book") || lower.includes("meeting") || lower.includes("interview") || lower.includes("schedule")) {
    return `Ajay is open to interviews and calls. Best way to schedule: email him at ${profile?.email ?? "ajaysood294@gmail.com"} or fill the contact form — he typically responds within a few hours.`;
  }

  if (lower.includes("experience") || lower.includes("work") || lower.includes("job") || lower.includes("company")) {
    return `Ajay has 1.5+ years at DesignersX Pvt Ltd, Mohali — Junior MERN Stack Developer (Apr 2025–present) and MERN Intern (Oct 2024–Mar 2025). Before tech, 3 years as Logistics Coordinator at PCCS Logistics, New Delhi.`;
  }

  return "Ajay is a MERN Stack Developer who built the Rexpt AI Receptionist SaaS — customer React apps, Next.js admin dashboards, Node.js APIs, Telnyx/Retell telephony, Google integrations, JWT/RBAC, Zustand, and Socket.IO. Ask me anything about his projects, stack, or availability.";
}

async function saveConversation(
  userMessage: string,
  assistantReply: string,
  sessionId?: string,
  fingerprint?: Record<string, unknown>
) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !userMessage) return;

  try {
    // Upsert visitor by anonymous_id (fingerprint hash)
    const anonId = fingerprint?.id ? String(fingerprint.id) : "unknown";
    let visitorId: string | null = null;

    if (anonId !== "unknown") {
      const { data: existingVisitor } = await supabase
        .from("visitors")
        .select("id")
        .eq("anonymous_id", anonId)
        .single();

      if (existingVisitor) {
        visitorId = existingVisitor.id;
        await supabase
          .from("visitors")
          .update({ last_seen_at: new Date().toISOString(), traits: fingerprint ?? {} })
          .eq("id", visitorId);
      } else {
        const { data: newVisitor } = await supabase
          .from("visitors")
          .insert({ anonymous_id: anonId, traits: fingerprint ?? {} })
          .select("id")
          .single();
        visitorId = newVisitor?.id ?? null;
      }
    }

    // Create or reuse session
    let activeSessionId = sessionId;

    if (!activeSessionId) {
      const { data: session } = await supabase
        .from("sessions")
        .insert({
          visitor_id: visitorId,
          status: "active",
          title: userMessage.slice(0, 60),
          last_message_at: new Date().toISOString()
        })
        .select("id")
        .single();
      activeSessionId = session?.id;
    } else {
      // Update last_message_at
      await supabase
        .from("sessions")
        .update({ last_message_at: new Date().toISOString() })
        .eq("id", activeSessionId);
    }

    if (!activeSessionId) return;

    // Save user message
    await supabase.from("messages").insert({
      session_id: activeSessionId,
      role: "user",
      content: userMessage,
      metadata: fingerprint ? { fingerprint } : {}
    });

    // Save assistant reply
    await supabase.from("messages").insert({
      session_id: activeSessionId,
      role: "assistant",
      content: assistantReply
    });
  } catch (error) {
    console.error("[chat] Failed to save conversation:", error);
  }
}

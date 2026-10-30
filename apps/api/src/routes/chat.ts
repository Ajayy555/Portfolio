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
        temperature: 0.3,
        max_tokens: 260,  // Short replies: lower latency + less Groq quota used
        messages: [
          {
            role: "system",
            content:
              "You are Ajay's portfolio AI assistant. Answer ONLY from the resume facts below. Be concise and persuasive — like a confident recruiter pitching Ajay. CRITICAL: Keep every reply to 1-2 short sentences maximum. No bullet points. No markdown. Voice-friendly plain text only. If asked for contact details, give: email ajaysood.dev235@gmail.com or WhatsApp +91-8054226467."
          },
          {
            role: "user",
            content: buildGroqContext(message)
          }
        ]
      })
    });

    if (!response.ok) {
      // 429 = rate limit hit — return the fast keyword fallback immediately
      if (response.status === 429) {
        console.warn("[chat] Groq rate limit (429) — using resume fallback");
      } else {
        console.error(`[chat] Groq API error: ${response.status}`);
      }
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
Visitor question: ${message}

Ajay Sood — MERN Stack Developer, Chandigarh, India

EXPERIENCE:
- Junior MERN Stack Developer at DesignersX Pvt Ltd, Mohali — Apr 2025 to Jun 2025
- MERN Stack Developer Intern at DesignersX Pvt Ltd, Mohali — Oct 2024 to Mar 2025
- Before tech: Logistics Coordinator at PCCS Logistics, New Delhi — Jan 2021 to Jan 2024 (3 years)
- Total tech experience: ~9 months at DesignersX (internship + full-time), currently looking for new opportunities

KEY PROJECT — Rexpt AI Receptionist SaaS:
- Full multi-portal SaaS: customer React app, Next.js admin CRM, partner dashboard, Node.js/Express backend
- Integrated Telnyx + Retell for AI voice telephony (call history, minutes, WebRTC dialer, call forwarding)
- Google Calendar, Contacts, Maps, OAuth integrations + Firebase Cloud Messaging for push notifications
- Role-based access: Admin, Partner, Partner Team, Affiliate Partner, Senior Sales, Junior Sales, Customer
- Zustand caching layer that fixed UI flickering and reduced API calls
- Public embeddable widget scripts for business clients
- Agent lifecycle: business intake, knowledge base, voice/language settings, phone assignment, go-live wizard

OTHER PROJECTS:
- Admin CRM & Partner Dashboard — Next.js, Sales Kanban, Socket.IO realtime, Zustand, JWT/RBAC
- Customer Onboarding App — React.js multi-step signup, post-purchase wizard, Google integrations, Firebase push
- Society Management SaaS — JWT auth, RBAC, secure multi-role check-in/out
- Foodeus food delivery app — MySQL schema optimization for Madrid client

TECH STACK:
- Frontend: React.js, Next.js, JavaScript ES6+, Material UI, Zustand, Context API, React Router, Recharts
- Backend: Node.js, Express.js, REST APIs, Sequelize, Mongoose, JWT, RBAC, Socket.IO, cron jobs
- Databases: MySQL, MongoDB
- Integrations: Telnyx, Retell, Google APIs (Maps/Calendar/Contacts/OAuth), Firebase Cloud Messaging
- Tools: Git, GitHub, Postman, VS Code

ACHIEVEMENTS: Received Recognition Award, Team Achievement award, and DSX Shield Award from DesignersX.

CONTACT:
- Email: ajaysood.dev235@gmail.com
- WhatsApp/Phone: +91-8054226467
- Secondary: +91-6239043696
- LinkedIn: linkedin.com/in/ajay-sood-7b4637308
- Currently open to new opportunities
`;
}


function buildResumeAwareReply(message: string) {
  const lower = message.toLowerCase();

  if (!message) {
    return "Hi! I'm Ajay's AI. Ask me about his projects, tech stack, experience, or how to get in touch.";
  }

  // Why hire / fit / recommend
  if (lower.includes("hire") || lower.includes("why") || lower.includes("recommend") || lower.includes("fit") || lower.includes("good") || lower.includes("best")) {
    return `Ajay has shipped a full production AI SaaS at DesignersX — customer portals, admin CRM, partner dashboards, and backend APIs — using React, Next.js, Node.js, Telnyx telephony, Google integrations, JWT/RBAC, and real-time Socket.IO. He's immediately productive on any MERN-stack team and is currently open to new opportunities.`;
  }

  // Rexpt / AI SaaS / main project
  if (lower.includes("rexpt") || lower.includes("receptionist") || lower.includes("saas") || lower.includes("ai saas") || lower.includes("multi-portal")) {
    return `Rexpt is a full AI Receptionist SaaS Ajay built at DesignersX — it covers customer onboarding in React, admin CRM and partner dashboards in Next.js, Node.js/Express APIs, Telnyx and Retell for AI voice calls, Google Calendar/Contacts sync, Firebase push notifications, and embeddable public widgets for business clients.`;
  }

  // CRM / dashboard / kanban / partner
  if (lower.includes("crm") || lower.includes("dashboard") || lower.includes("kanban") || lower.includes("partner") || lower.includes("admin")) {
    return `Ajay built the Admin CRM and Partner Dashboard in Next.js with a Sales Kanban, realtime Socket.IO updates, Zustand caching that fixed UI flickering, and role-based access for 7 different user types — all in production at DesignersX.`;
  }

  // Telephony / voice / Telnyx / Retell / calls
  if (lower.includes("telnyx") || lower.includes("retell") || lower.includes("telephony") || lower.includes("call")) {
    return `Ajay integrated Telnyx and Retell in the Rexpt platform — AI voice calls, call history tracking, minutes calculation, WebRTC dialer flows, automated ticket generation, and call forwarding setup for business clients.`;
  }

  // Google / Firebase / integrations
  if (lower.includes("google") || lower.includes("calendar") || lower.includes("firebase") || lower.includes("integration")) {
    return `Ajay wired Google Calendar, Contacts, Maps, and OAuth into Rexpt's customer app, plus Firebase Cloud Messaging for push notifications — all production-live at DesignersX.`;
  }

  // Auth / security / JWT / RBAC
  if (lower.includes("security") || lower.includes("jwt") || lower.includes("rbac") || lower.includes("auth")) {
    return `Ajay implemented JWT authentication and fine-grained RBAC across multiple projects — 7 user roles in Rexpt and a secure Society Management SaaS — with zero reported security incidents.`;
  }

  // Tech stack
  if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech") || lower.includes("know") || lower.includes("language")) {
    return `Ajay's stack: React.js, Next.js, Node.js, Express.js, MySQL, MongoDB, JWT/RBAC, Zustand, Socket.IO, Firebase, Telnyx, Retell, Google APIs, Material UI, Sequelize, Mongoose — all used in production.`;
  }

  // Experience / where worked / company / organization / last org / DesignersX
  if (lower.includes("experience") || lower.includes("work") || lower.includes("job") || lower.includes("company") || lower.includes("organiz") || lower.includes("designersx") || lower.includes("last")) {
    return `Ajay worked at DesignersX Pvt Ltd in Mohali — first as MERN Stack Intern (Oct 2024–Mar 2025), then as Junior MERN Stack Developer (Apr 2025–Jun 2025). Before tech he spent 3 years as Logistics Coordinator at PCCS Logistics in New Delhi. He's now open to new opportunities.`;
  }

  // Available / open / looking / freelance / contract
  if (lower.includes("available") || lower.includes("open") || lower.includes("looking") || lower.includes("freelance") || lower.includes("contract") || lower.includes("opportunit")) {
    return `Yes, Ajay is actively looking for new opportunities — full-time, contract, or freelance. Reach him at ajaysood.dev235@gmail.com or WhatsApp +91-8054226467.`;
  }

  // Contact / reach / phone / WhatsApp / email
  if (lower.includes("contact") || lower.includes("email") || lower.includes("reach") || lower.includes("connect") || lower.includes("phone") || lower.includes("whatsapp") || lower.includes("mobile") || lower.includes("number")) {
    return `Reach Ajay at ajaysood.dev235@gmail.com or WhatsApp +91-8054226467. He responds within a few hours.`;
  }

  // Book / meeting / interview / schedule
  if (lower.includes("book") || lower.includes("meeting") || lower.includes("interview") || lower.includes("schedule")) {
    return `Ajay is open to interviews and calls — email ajaysood.dev235@gmail.com or fill the contact form and he'll respond within a few hours.`;
  }

  // Awards / recognition / achievements / shield
  if (lower.includes("award") || lower.includes("recognition") || lower.includes("achiev") || lower.includes("shield")) {
    return `Ajay received three awards from DesignersX — a Recognition Award for outstanding contribution, a Team Achievement award, and the DSX Shield Award for excellence.`;
  }

  // Location
  if (lower.includes("location") || lower.includes("where") || lower.includes("city") || lower.includes("chandigarh") || lower.includes("india")) {
    return `Ajay is based in Chandigarh, India and is open to remote work or relocation.`;
  }

  return "Ajay is a MERN Stack Developer who built the Rexpt AI Receptionist SaaS at DesignersX — React, Next.js, Node.js, Telnyx telephony, Google integrations, JWT/RBAC, and real-time Socket.IO. He's currently open to new opportunities. Ask me anything!";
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

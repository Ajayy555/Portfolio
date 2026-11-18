import { KNOWLEDGE_BASE, KnowledgeChunk } from "@/data/knowledgeBase";

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
  "in", "on", "at", "to", "for", "with", "by", "about", "against", "between",
  "into", "through", "during", "before", "after", "above", "below", "from",
  "up", "down", "out", "off", "over", "under", "again", "further",
  "then", "once", "here", "there", "when", "where", "why", "how", "all",
  "any", "both", "each", "few", "more", "most", "other", "some", "such",
  "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very",
  "can", "will", "just", "don", "should", "now", "i", "me", "my",
  "myself", "we", "our", "you", "your", "he", "him", "his", "she", "her",
  "they", "them", "what", "which", "who", "whom", "this", "that", "these",
  "those", "am", "do", "does", "did", "have", "has", "had", "bhai", "bta", "kuch"
]);

export interface AIResponse {
  spokenText: string;
  chatText: string;
  matchedTopic: string;
  confidence: number;
}

export function queryKnowledgeEngine(rawQuery: string): AIResponse {
  const query = rawQuery.toLowerCase().trim();

  if (!query) {
    return {
      spokenText: "Hi! Ask me anything about Ajay's tech stack, salary expectations, Rexpt SaaS, or experience.",
      chatText: "Hi! I am Ajay's AI Representative grounded in his verified resume knowledge base. You can ask me about his tech stack, projects (Rexpt, Society Management, Foodeus), education, salary expectations, or awards.",
      matchedTopic: "greeting",
      confidence: 1.0,
    };
  }

  // High-priority direct intent matching based on verified resume facts:

  // 0. Contact Details, Phone, Email, WhatsApp, LinkedIn, GitHub
  const isContactFeatureQuery =
    query.includes("contact sync") ||
    query.includes("google contacts") ||
    query.includes("email drip") ||
    query.includes("email campaign") ||
    query.includes("phone forwarding") ||
    query.includes("phone number assignment");

  if (
    !isContactFeatureQuery &&
    (query.includes("contact") ||
      query.includes("phone") ||
      query.includes("mobile") ||
      query.includes("number") ||
      query.includes("whatsapp") ||
      query.includes("email") ||
      query.includes("gmail") ||
      query.includes("linkedin") ||
      query.includes("github") ||
      query.includes("reach") ||
      query.includes("connect with") ||
      query.includes("sampark"))
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "contact-details")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.99,
    };
  }

  // 0B. Resume / CV Download & Full Snapshot
  if (
    query.includes("resume") ||
    query.includes("cv") ||
    query.includes("biodata") ||
    query.includes("download pdf")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "resume-snapshot")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.99,
    };
  }

  // 0C. Web Paint Technology Industrial Training
  if (
    query.includes("web paint") ||
    query.includes("webpaint") ||
    query.includes("industrial training") ||
    query.includes("training")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "web-paint-training")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.99,
    };
  }

  // 0D. Voice-AI Stack, Payments & Third-Party Integrations (ElevenLabs, Groq, Stripe, Cloudinary, etc.)
  if (
    query.includes("elevenlabs") ||
    query.includes("groq") ||
    query.includes("llama") ||
    query.includes("stripe") ||
    query.includes("cloudinary") ||
    query.includes("integration") ||
    query.includes("third party") ||
    query.includes("third-party") ||
    query.includes("claude code") ||
    query.includes("redux toolkit") ||
    query.includes("recharts") ||
    query.includes("fullcalendar")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "voice-ai-integrations")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 1. Inbound Calls & Telephony Webhooks (Telnyx/Twilio)
  if (
    query.includes("inbound") ||
    query.includes("call handling") ||
    query.includes("minute deduction") ||
    (query.includes("webhook") && (query.includes("call") || query.includes("telnyx") || query.includes("twilio")))
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-inbound-telephony")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 2. VoIP Outbound Dialer
  if (
    query.includes("voip") ||
    query.includes("dialer") ||
    query.includes("outbound") ||
    query.includes("international call")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-voip-dialer")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 3. Drip Email Campaign & Demo Agents
  if (
    query.includes("drip") ||
    query.includes("demo agent") ||
    query.includes("temporary agent") ||
    (query.includes("email") && query.includes("campaign"))
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-partner-drip-campaign")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 4. Onboarding & Google My Business Auto-Fetch
  if (
    query.includes("onboarding") ||
    query.includes("google my business") ||
    query.includes("contact sync") ||
    query.includes("signup") ||
    query.includes("go live")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-google-onboarding")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 5. Kanban Lead View & Referral Tracking
  if (
    query.includes("kanban") ||
    query.includes("pipeline") ||
    query.includes("drag and drop") ||
    query.includes("referral") ||
    query.includes("affiliate")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-kanban-leads")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 6. Society Management SaaS Platform
  if (
    query.includes("society") ||
    query.includes("society management") ||
    query.includes("residential") ||
    query.includes("guard") ||
    query.includes("gatekeeper")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "project-society-management")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 7. Foodeus Madrid Food Delivery App
  if (
    query.includes("foodeus") ||
    query.includes("fodeus") ||
    query.includes("madrid") ||
    query.includes("food delivery") ||
    (query.includes("mysql") && query.includes("optimization"))
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "project-fodeus-delivery")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 8. Education & Academic Background
  if (
    query.includes("education") ||
    query.includes("degree") ||
    query.includes("college") ||
    query.includes("university") ||
    query.includes("bca") ||
    query.includes("panjab university") ||
    query.includes("marks") ||
    query.includes("percentage") ||
    query.includes("qualification")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "education-academics")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 9. Salary, CTC & Expected Compensation
  if (
    query.includes("salary") ||
    query.includes("ctc") ||
    query.includes("package") ||
    query.includes("compensation") ||
    query.includes("remuneration") ||
    query.includes("kitna") ||
    query.includes("kitni") ||
    /\b(18k|26k|28k|lpa)\b/.test(query) ||
    (/\bpay\b/.test(query) && !query.includes("payment") && !query.includes("stripe"))
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "salary-compensation")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 10. Zustand, Re-Rendering & UI Flickering Fix
  if (
    query.includes("zustand") ||
    query.includes("flicker") ||
    query.includes("re-render") ||
    query.includes("rerender") ||
    query.includes("indexeddb") ||
    query.includes("redux")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "state-management-zustand")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 11. Real-time Notifications (Socket.IO + Firebase FCM)
  if (
    query.includes("socket") ||
    query.includes("socket.io") ||
    query.includes("firebase") ||
    query.includes("fcm") ||
    query.includes("push notification")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-realtime-notifications")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.98,
    };
  }

  // 12. Rexpt Flagship Overview
  if (
    query.includes("rexpt") ||
    query.includes("receptionist") ||
    query.includes("telnyx") ||
    query.includes("retell")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "rexpt-ecosystem-overview")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.96,
    };
  }

  // 13. DesignersX Tenure & Awards
  if (
    query.includes("award") ||
    query.includes("shield") ||
    query.includes("recogni") ||
    query.includes("designersx") ||
    query.includes("tenure") ||
    query.includes("experience") ||
    query.includes("years")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "designersx-tenure-awards")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.96,
    };
  }

  // 14. Availability & Notice Period
  if (
    query.includes("notice") ||
    query.includes("join") ||
    query.includes("available") ||
    query.includes("relocate") ||
    query.includes("city") ||
    query.includes("location")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "availability-joining")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.96,
    };
  }

  // 15. Databases: MongoDB vs MySQL
  if (
    query.includes("database") ||
    query.includes("databases") ||
    query.includes("mongodb") ||
    query.includes("mysql") ||
    query.includes("sql") ||
    query.includes("mongoose") ||
    query.includes("sequelize")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "tech-databases-deepdive")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // 16. Frontend Deep Dive (React, Next.js, TypeScript)
  if (
    query.includes("frontend") ||
    query.includes("react") ||
    query.includes("next") ||
    query.includes("typescript") ||
    query.includes("tailwind")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "tech-frontend-deepdive")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // 17. Backend Deep Dive (Node.js, Express)
  if (
    query.includes("backend") ||
    query.includes("node") ||
    query.includes("express") ||
    query.includes("rest api")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "tech-backend-deepdive")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // 18. General Tech Stack Overview
  if (
    query.includes("stack") ||
    query.includes("tech") ||
    query.includes("skills") ||
    query.includes("tools")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "tech-stack-overview")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // 19. All Key Projects Overview
  if (
    query.includes("project") ||
    query.includes("built") ||
    query.includes("work done") ||
    query.includes("portfolio")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "all-projects-overview")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // 20. Profile Introduction / Who is Ajay
  if (
    query.includes("who is") ||
    query.includes("about ajay") ||
    query.includes("introduce") ||
    query.includes("summary") ||
    query.includes("profile")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "profile-summary")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // 21. Why Hire / Strengths
  if (
    query.includes("why hire") ||
    query.includes("why ajay") ||
    query.includes("strength") ||
    query.includes("hire him")
  ) {
    const chunk = KNOWLEDGE_BASE.find((c) => c.id === "engineering-attitude-why-hire")!;
    return {
      spokenText: chunk.spokenAnswer,
      chatText: chunk.detailedText,
      matchedTopic: chunk.topic,
      confidence: 0.95,
    };
  }

  // ---------------------------------------------------------
  // Multi-Vector TF-IDF Scoring Fallback over All 20 Chunks
  // ---------------------------------------------------------
  const tokens = query
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

  const scoredChunks = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;
    if (query.includes(chunk.topic.toLowerCase())) score += 20;

    for (const kw of chunk.keywords) {
      if (query.includes(kw)) score += 8;
      for (const token of tokens) {
        if (kw === token) score += 6;
        else if (kw.includes(token)) score += 3;
      }
    }

    const summaryLower = chunk.summary.toLowerCase();
    for (const token of tokens) {
      if (summaryLower.includes(token)) score += 3;
    }

    const detailedLower = chunk.detailedText.toLowerCase();
    for (const token of tokens) {
      if (detailedLower.includes(token)) score += 1;
    }

    return { chunk, score };
  });

  scoredChunks.sort((a, b) => b.score - a.score);
  const top = scoredChunks[0];

  if (top && top.score >= 6) {
    return {
      spokenText: top.chunk.spokenAnswer,
      chatText: top.chunk.detailedText,
      matchedTopic: top.chunk.topic,
      confidence: Math.min(top.score / 40, 0.95),
    };
  }

  // Intelligent fallback grounded in Ajay's full resume
  return {
    spokenText:
      "Ajay is a MERN Stack Developer with 1.5 plus years of experience at DesignersX. Ask me about his contact details, Rexpt AI SaaS, projects, tech stack, education, Web Paint training, or expected CTC.",
    chatText: `Ajay's verified resume overview:
• Contact: +91-8054226467 (Phone/WhatsApp) | ajaysood.dev235@gmail.com | Chandigarh, India
• Experience: Junior MERN Stack Developer & Paid Intern at DesignersX Pvt Ltd, Mohali (1.5+ yrs) + MERN Training at Web Paint Technology, Mohali (Aug–Sep 2024).
• Key Projects: Rexpt Voice-AI Receptionist SaaS (Telnyx/Twilio, ElevenLabs, Retell AI, Groq, Admin CRM Kanban, Partner Portal, VoIP Dialer, Socket.IO, Firebase FCM), Society Management SaaS (JWT/RBAC), and Fodeus Food Delivery backend (Madrid).
• Performance Win: Eliminated CRM UI flickering & cut re-renders by 35% using Zustand + IndexedDB.
• Compensation: Last drawn ₹18,000/mo | Expected ₹26,000 – ₹28,000/mo (Immediate Joiner).
• Education: BCA — Panjab University (69%) | Class XII IT (81%) | Class X (CGPA 7.8).`,
    matchedTopic: "Resume Knowledge Base",
    confidence: 0.6,
  };
}

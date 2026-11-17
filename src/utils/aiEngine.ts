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
    query.includes("pay") ||
    query.includes("kitna") ||
    query.includes("kitni") ||
    query.includes("18") ||
    query.includes("26") ||
    query.includes("28") ||
    query.includes("cost")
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

  // Intelligent fallback grounded in Ajay's resume
  return {
    spokenText:
      "Ajay is a MERN Stack Developer at DesignersX (1.5+ yrs exp). Ask me directly about Rexpt SaaS, inbound call handling, the VoIP dialer, Society Management, or his expected CTC (26-28k).",
    chatText: `Ajay's verified production resume includes:
• Flagship SaaS: Rexpt AI Receptionist (Inbound Telnyx webhooks, VoIP outbound dialer, Google My Business auto-fetch, 7-14 day drip campaigns, Socket.IO live notifications).
• Other Systems: Society Management SaaS (route-level RBAC) & Foodeus (Madrid food delivery SQL optimization).
• Performance Win: Eliminated CRM UI flickering & reduced re-renders by 35% with Zustand and IndexedDB.
• Compensation: Last drawn ₹18,000/mo; Expected ₹26,000 – ₹28,000/mo (Immediate Joiner).
• Education: Bachelor of Computer Applications (BCA) from Panjab University (69%).`,
    matchedTopic: "Resume Knowledge Base",
    confidence: 0.6,
  };
}

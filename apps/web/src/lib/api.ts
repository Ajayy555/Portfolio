import type { ApiResponse, LeadInput, PortfolioPayload } from "@portfolio/types";

const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export async function getPortfolio(): Promise<PortfolioPayload> {
  const response = await fetch(`${apiUrl}/api/portfolio`);

  if (!response.ok) {
    throw new Error("Unable to load portfolio data.");
  }

  const payload = (await response.json()) as ApiResponse<PortfolioPayload>;

  return payload.data;
}

// Generate a simple device fingerprint
function generateFingerprint(): Record<string, unknown> {
  const nav = navigator;
  const scr = screen;
  const raw = `${nav.userAgent}|${scr.width}x${scr.height}|${nav.language}|${Intl.DateTimeFormat().resolvedOptions().timeZone}`;
  // Simple hash
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    const chr = raw.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0;
  }

  return {
    id: `fp_${Math.abs(hash).toString(36)}`,
    browser: nav.userAgent.includes("Chrome") ? "Chrome" : nav.userAgent.includes("Firefox") ? "Firefox" : nav.userAgent.includes("Safari") ? "Safari" : "Other",
    os: nav.userAgent.includes("Windows") ? "Windows" : nav.userAgent.includes("Mac") ? "macOS" : nav.userAgent.includes("Linux") ? "Linux" : nav.userAgent.includes("Android") ? "Android" : nav.userAgent.includes("iPhone") ? "iOS" : "Unknown",
    screen: `${scr.width}x${scr.height}`,
    language: nav.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    timestamp: new Date().toISOString()
  };
}

// Persistent fingerprint (generated once per page load)
const deviceFingerprint = generateFingerprint();

export async function sendChatMessage(message: string, sessionId?: string): Promise<string> {
  const response = await fetch(`${apiUrl}/api/chat/message`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message, session_id: sessionId, fingerprint: deviceFingerprint })
  });

  if (!response.ok) {
    throw new Error("Assistant API failed.");
  }

  const payload = (await response.json()) as ApiResponse<{ reply: string }>;

  return payload.data.reply;
}

export async function createLead(input: LeadInput): Promise<{ stored?: boolean; message?: string }> {
  const response = await fetch(`${apiUrl}/api/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });

  if (!response.ok) {
    throw new Error("Lead capture failed.");
  }

  const payload = (await response.json()) as ApiResponse<{ stored?: boolean; message?: string }>;

  return payload.data;
}

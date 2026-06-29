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

export async function sendChatMessage(message: string): Promise<string> {
  const response = await fetch(`${apiUrl}/api/chat/message`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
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

import type { VisitorInfo, StoredVisitRecord } from "./visitorTracker";

const API_ENDPOINT = "/api/portfolio";

async function safeFetchJson(
  url: string,
  options: RequestInit,
  timeoutMs = 5000
): Promise<{ status: number; data: any } | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      // Happens on local Vite dev server where /api/* rewrites to index.html
      return null;
    }
    const data = await res.json();
    return { status: res.status, data };
  } catch {
    return null;
  }
}

export async function postVisitToCloud(
  visitor: VisitorInfo,
  device: string
): Promise<boolean> {
  const result = await safeFetchJson(API_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "record_visit", visitor, device }),
  });
  return Boolean(result && result.status === 200 && result.data?.configured && result.data?.ok);
}

export async function postLeadToCloud(
  lead: { id: string; name: string; email: string; message: string },
  visitor: VisitorInfo
): Promise<boolean> {
  const result = await safeFetchJson(API_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "add_lead", lead, visitor }),
  });
  return Boolean(result && result.status === 200 && result.data?.configured && result.data?.ok);
}

export async function postChatToCloud(
  userText: string,
  assistantReply: string,
  visitor: VisitorInfo
): Promise<boolean> {
  const result = await safeFetchJson(API_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "save_chat", userText, assistantReply, visitor }),
  });
  return Boolean(result && result.status === 200 && result.data?.configured && result.data?.ok);
}

export interface CloudAdminResponse {
  mode: "cloud" | "local" | "unauthorized";
  visits?: StoredVisitRecord[];
  leads?: any[];
  chats?: any[];
}

export async function fetchAdminDataFromCloud(
  adminPassword: string
): Promise<CloudAdminResponse> {
  const result = await safeFetchJson(`${API_ENDPOINT}?action=admin_data`, {
    method: "GET",
    headers: {
      "x-admin-password": adminPassword,
    },
  });

  if (!result) return { mode: "local" };
  if (result.status === 401) return { mode: "unauthorized" };
  if (result.status === 200 && result.data?.configured) {
    return {
      mode: "cloud",
      visits: Array.isArray(result.data.visits) ? result.data.visits : [],
      leads: Array.isArray(result.data.leads) ? result.data.leads : [],
      chats: Array.isArray(result.data.chats) ? result.data.chats : [],
    };
  }
  return { mode: "local" };
}

export async function mutateAdminCloud(
  adminPassword: string,
  payload: Record<string, any>
): Promise<boolean> {
  const result = await safeFetchJson(API_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-password": adminPassword,
    },
    body: JSON.stringify(payload),
  });
  return Boolean(result && result.status === 200 && result.data?.configured && result.data?.ok);
}

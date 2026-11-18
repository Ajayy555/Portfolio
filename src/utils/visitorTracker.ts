export interface VisitorInfo {
  ip: string;
  location: string;
}

export interface StoredVisitRecord {
  ip: string;
  location: string;
  visitCount: number;
  firstVisit: string;
  lastVisit: string;
  device?: string;
  recentTimestamps: string[];
}

export const VISITS_STORAGE_KEY = "portfolio_visits_v2";

let cachedVisitorInfo: VisitorInfo | null = null;
let visitRecordedThisLoad = false;

function detectDeviceSummary(): string {
  if (typeof navigator === "undefined") return "Unknown Device";
  const ua = navigator.userAgent;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  let browser = "Browser";
  if (ua.includes("Edg/")) browser = "Edge";
  else if (ua.includes("Chrome/")) browser = "Chrome";
  else if (ua.includes("Firefox/")) browser = "Firefox";
  else if (ua.includes("Safari/")) browser = "Safari";

  let os = "OS";
  if (ua.includes("Windows")) os = "Windows";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
  else if (ua.includes("Mac OS")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";

  return `${browser} • ${os}${isMobile ? " (Mobile)" : " (Desktop)"}`;
}

export function getStoredVisits(): StoredVisitRecord[] {
  try {
    const raw = localStorage.getItem(VISITS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function recordPortfolioVisit(): Promise<StoredVisitRecord | null> {
  // Guard against React StrictMode double-invoke on single page load
  if (visitRecordedThisLoad) return null;
  visitRecordedThisLoad = true;

  try {
    const info = await getVisitorInfo();
    const nowStr = new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const device = detectDeviceSummary();
    const existing = getStoredVisits();

    const idx = existing.findIndex((item) => item.ip === info.ip);
    let updatedRecord: StoredVisitRecord;

    if (idx >= 0) {
      const prev = existing[idx];
      updatedRecord = {
        ...prev,
        location: info.location || prev.location,
        visitCount: prev.visitCount + 1,
        lastVisit: nowStr,
        device,
        recentTimestamps: [nowStr, ...(prev.recentTimestamps || [])].slice(0, 25),
      };
      existing.splice(idx, 1);
      existing.unshift(updatedRecord);
    } else {
      updatedRecord = {
        ip: info.ip,
        location: info.location,
        visitCount: 1,
        firstVisit: nowStr,
        lastVisit: nowStr,
        device,
        recentTimestamps: [nowStr],
      };
      existing.unshift(updatedRecord);
    }

    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(existing));
    return updatedRecord;
  } catch {
    return null;
  }
}

export async function getVisitorInfo(): Promise<VisitorInfo> {
  if (cachedVisitorInfo) return cachedVisitorInfo;

  try {
    const stored = sessionStorage.getItem("portfolio_visitor_cache");
    if (stored) {
      cachedVisitorInfo = JSON.parse(stored);
      return cachedVisitorInfo!;
    }
  } catch (e) {
    // sessionStorage might be restricted
  }

  // Attempt 1: Fast free lookup via ipapi.co (IP + City + Country)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const res = await fetch("https://ipapi.co/json/", { signal: controller.signal });
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      if (data.ip) {
        const loc = [data.city, data.region, data.country_name].filter(Boolean).join(", ") || "India";
        const info: VisitorInfo = {
          ip: data.ip,
          location: loc,
        };
        cachedVisitorInfo = info;
        try {
          sessionStorage.setItem("portfolio_visitor_cache", JSON.stringify(info));
        } catch (e) {}
        return info;
      }
    }
  } catch (e) {
    // Fall through to Attempt 2
  }

  // Attempt 2: Fallback to ipify.org (IP only)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);
    const res = await fetch("https://api.ipify.org?format=json", { signal: controller.signal });
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      if (data.ip) {
        const info: VisitorInfo = {
          ip: data.ip,
          location: "Location by IP",
        };
        cachedVisitorInfo = info;
        try {
          sessionStorage.setItem("portfolio_visitor_cache", JSON.stringify(info));
        } catch (e) {}
        return info;
      }
    }
  } catch (e) {
    // Fall through to fallback
  }

  // Fallback: Local client fingerprint
  let fallbackId = "127.0.0.1 (Local)";
  try {
    let localId = localStorage.getItem("portfolio_visitor_fingerprint");
    if (!localId) {
      localId = "Client_" + Math.random().toString(36).substring(2, 8).toUpperCase();
      localStorage.setItem("portfolio_visitor_fingerprint", localId);
    }
    fallbackId = localId;
  } catch (e) {}

  const fallback: VisitorInfo = {
    ip: fallbackId,
    location: "Local Device / Network",
  };
  cachedVisitorInfo = fallback;
  return fallback;
}

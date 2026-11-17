export interface VisitorInfo {
  ip: string;
  location: string;
}

let cachedVisitorInfo: VisitorInfo | null = null;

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

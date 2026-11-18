import { postVisitToCloud } from "./portfolioApi";

export interface VisitorInfo {
  ip: string;
  location: string;
  city?: string;
  region?: string;
  country?: string;
  postal?: string;
  isp?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
}

export interface StoredVisitRecord {
  ip: string;
  location: string;
  city?: string;
  region?: string;
  country?: string;
  postal?: string;
  isp?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  visitCount: number;
  firstVisit: string;
  lastVisit: string;
  device?: string;
  recentTimestamps: string[];
}

export const VISITS_STORAGE_KEY = "portfolio_visits_v2";
const GEO_CACHE_KEY = "portfolio_visitor_geo_cache_v3";
const GEO_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes shared across all tabs

let cachedVisitorInfo: VisitorInfo | null = null;
let inFlightGeoPromise: Promise<VisitorInfo> | null = null;
let visitRecordedThisLoad = false;

export function parseLocationParts(target: {
  city?: string;
  region?: string;
  country?: string;
  location?: string;
}): { city?: string; state?: string; country?: string } {
  if (target.city || target.region || target.country) {
    return {
      city: target.city,
      state: target.region,
      country: target.country,
    };
  }
  const raw = (target.location || "").trim();
  if (
    !raw ||
    raw === "Location by IP" ||
    raw === "Location unavailable" ||
    raw === "Local Device / Network" ||
    raw === "Unknown Location"
  ) {
    return {};
  }
  const parts = raw
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 3) {
    return { city: parts[0], state: parts[1], country: parts[2] };
  }
  if (parts.length === 2) {
    return { city: parts[0], country: parts[1] };
  }
  return { country: parts[0] };
}

export function buildMapLinks(target: { location?: string; lat?: number; lon?: number }) {
  const hasCoords =
    typeof target.lat === "number" &&
    typeof target.lon === "number" &&
    !Number.isNaN(target.lat) &&
    !Number.isNaN(target.lon);

  const query = hasCoords
    ? `${target.lat},${target.lon}`
    : encodeURIComponent(target.location || "India");

  return {
    hasCoords,
    embedUrl: `https://maps.google.com/maps?q=${query}&z=12&output=embed`,
    externalUrl: hasCoords
      ? `https://www.google.com/maps?q=${target.lat},${target.lon}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          target.location || "India"
        )}`,
  };
}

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
        city: info.city || prev.city,
        region: info.region || prev.region,
        country: info.country || prev.country,
        postal: info.postal || prev.postal,
        isp: info.isp || prev.isp,
        timezone: info.timezone || prev.timezone,
        lat: info.lat ?? prev.lat,
        lon: info.lon ?? prev.lon,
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
        city: info.city,
        region: info.region,
        country: info.country,
        postal: info.postal,
        isp: info.isp,
        timezone: info.timezone,
        lat: info.lat,
        lon: info.lon,
        visitCount: 1,
        firstVisit: nowStr,
        lastVisit: nowStr,
        device,
        recentTimestamps: [nowStr],
      };
      existing.unshift(updatedRecord);
    }

    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(existing));

    // Also persist globally to Upstash Redis via /api/portfolio (works across all browsers/devices)
    postVisitToCloud(info, device).catch(() => {});

    return updatedRecord;
  } catch {
    return null;
  }
}

async function fetchJsonWithTimeout(url: string, ms = 2200): Promise<any | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), ms);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function readCachedVisitor(): VisitorInfo | null {
  if (cachedVisitorInfo) return cachedVisitorInfo;
  try {
    const raw = localStorage.getItem(GEO_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.info?.ip && Date.now() - Number(parsed.savedAt || 0) < GEO_CACHE_TTL_MS) {
        cachedVisitorInfo = parsed.info;
        return cachedVisitorInfo;
      }
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedVisitor(info: VisitorInfo): VisitorInfo {
  cachedVisitorInfo = info;
  try {
    localStorage.setItem(
      GEO_CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), info })
    );
  } catch {
    // ignore storage errors
  }
  return info;
}

async function queryIpApiCo(): Promise<VisitorInfo> {
  const ipapi = await fetchJsonWithTimeout("https://ipapi.co/json/", 2200);
  if (ipapi && ipapi.ip && !ipapi.error) {
    const loc =
      [ipapi.city, ipapi.region, ipapi.country_name].filter(Boolean).join(", ") ||
      "Unknown Location";
    return {
      ip: ipapi.ip,
      location: loc,
      city: ipapi.city || undefined,
      region: ipapi.region || undefined,
      country: ipapi.country_name || undefined,
      postal: ipapi.postal || undefined,
      isp: ipapi.org || undefined,
      timezone: ipapi.timezone || undefined,
      lat: typeof ipapi.latitude === "number" ? ipapi.latitude : undefined,
      lon: typeof ipapi.longitude === "number" ? ipapi.longitude : undefined,
    };
  }
  throw new Error("ipapi.co failed");
}

async function queryIpWhoIs(): Promise<VisitorInfo> {
  const ipwho = await fetchJsonWithTimeout("https://ipwho.is/", 2200);
  if (ipwho && ipwho.success !== false && ipwho.ip) {
    const loc =
      [ipwho.city, ipwho.region, ipwho.country].filter(Boolean).join(", ") ||
      "Unknown Location";
    return {
      ip: ipwho.ip,
      location: loc,
      city: ipwho.city || undefined,
      region: ipwho.region || undefined,
      country: ipwho.country || undefined,
      postal: ipwho.postal || undefined,
      isp: ipwho.connection?.isp || ipwho.connection?.org || undefined,
      timezone: ipwho.timezone?.id || undefined,
      lat: typeof ipwho.latitude === "number" ? ipwho.latitude : undefined,
      lon: typeof ipwho.longitude === "number" ? ipwho.longitude : undefined,
    };
  }
  throw new Error("ipwho.is failed");
}

async function queryGeoJs(): Promise<VisitorInfo> {
  const geojs = await fetchJsonWithTimeout("https://get.geojs.io/v1/ip/geo.json", 2200);
  if (geojs && geojs.ip) {
    const loc =
      [geojs.city, geojs.region, geojs.country].filter(Boolean).join(", ") ||
      "Unknown Location";
    const latNum = geojs.latitude ? Number(geojs.latitude) : undefined;
    const lonNum = geojs.longitude ? Number(geojs.longitude) : undefined;
    return {
      ip: geojs.ip,
      location: loc,
      city: geojs.city || undefined,
      region: geojs.region || undefined,
      country: geojs.country || undefined,
      isp: geojs.organization_name || geojs.organization || undefined,
      timezone: geojs.timezone || undefined,
      lat: latNum && !Number.isNaN(latNum) ? latNum : undefined,
      lon: lonNum && !Number.isNaN(lonNum) ? lonNum : undefined,
    };
  }
  throw new Error("geojs.io failed");
}

function firstResolved<T>(promises: Promise<T>[]): Promise<T> {
  return new Promise((resolve, reject) => {
    let rejectedCount = 0;
    promises.forEach((p) => {
      p.then(resolve).catch(() => {
        rejectedCount += 1;
        if (rejectedCount === promises.length) {
          reject(new Error("All geo providers failed"));
        }
      });
    });
  });
}

export async function getVisitorInfo(): Promise<VisitorInfo> {
  const cached = readCachedVisitor();
  if (cached) return cached;

  if (inFlightGeoPromise) return inFlightGeoPromise;

  inFlightGeoPromise = (async () => {
    // Race all 3 free Geo-IP providers in parallel -> resolves on the fastest valid response (~200-500ms)
    try {
      const fastest = await firstResolved([
        queryIpApiCo(),
        queryIpWhoIs(),
        queryGeoJs(),
      ]);
      return writeCachedVisitor(fastest);
    } catch {
      // Fall through to IP-only fallback
    }

    // Attempt 4: ipify.org (IP-only fallback)
    const ipify = await fetchJsonWithTimeout("https://api.ipify.org?format=json", 1800);
    if (ipify && ipify.ip) {
      return writeCachedVisitor({
        ip: ipify.ip,
        location: "Location unavailable",
      });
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
    } catch {
      // ignore
    }

    const fallback: VisitorInfo = {
      ip: fallbackId,
      location: "Local Device / Network",
    };
    cachedVisitorInfo = fallback;
    return fallback;
  })();

  try {
    return await inFlightGeoPromise;
  } finally {
    inFlightGeoPromise = null;
  }
}

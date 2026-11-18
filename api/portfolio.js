// Vercel Serverless Function (Node.js ESM) — Global Portfolio Storage via Upstash Redis REST API
// Zero external dependencies. Automatically detects Vercel Storage / Upstash Redis env vars.

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Ajay1109";

const KEY_VISITS = "portfolio:v2:visits";
const KEY_LEADS = "portfolio:v2:leads";
const KEY_CHATS = "portfolio:v2:chats";

const INDIA_STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CT: "Chhattisgarh",
  CG: "Chhattisgarh",
  DH: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  OD: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UT: "Uttarakhand",
  UK: "Uttarakhand",
  WB: "West Bengal",
};

function getRedisConfig() {
  // 1. Standard Upstash / Vercel KV variable names
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return {
      url: process.env.UPSTASH_REDIS_REST_URL.replace(/\/$/, ""),
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    };
  }
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    return {
      url: process.env.KV_REST_API_URL.replace(/\/$/, ""),
      token: process.env.KV_REST_API_TOKEN,
    };
  }

  // 2. Auto-detect custom prefixes created via Vercel Storage Marketplace
  for (const [k, v] of Object.entries(process.env)) {
    if (!v) continue;
    if (k.endsWith("_REST_URL") || k.endsWith("_REST_API_URL")) {
      const tokenKey = k.replace(/_URL$/, "_TOKEN");
      if (process.env[tokenKey]) {
        return {
          url: v.replace(/\/$/, ""),
          token: process.env[tokenKey],
        };
      }
    }
  }
  return null;
}

async function redisCommand(config, commandArray) {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commandArray),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Redis error (${res.status}): ${text}`);
  }
  const data = await res.json();
  return data.result;
}

async function redisGetJson(config, key, fallback = []) {
  try {
    const raw = await redisCommand(config, ["GET", key]);
    if (!raw) return fallback;
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

async function redisSetJson(config, key, value) {
  await redisCommand(config, ["SET", key, JSON.stringify(value)]);
}

function safeDecode(val) {
  if (!val || typeof val !== "string") return undefined;
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

function getCountryName(code) {
  if (!code) return undefined;
  if (code.length > 2) return code;
  try {
    const display = new Intl.DisplayNames(["en"], { type: "region" });
    return display.of(code.toUpperCase()) || code;
  } catch {
    return code;
  }
}

function formatIST(includeSeconds = false) {
  return new Date().toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    ...(includeSeconds ? { second: "2-digit" } : {}),
  });
}

function formatISTTime() {
  return new Date().toLocaleTimeString("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function extractVisitorGeo(req, clientVisitor = {}) {
  const headers = req.headers || {};

  const forwardedFor = headers["x-forwarded-for"];
  const headerIp =
    (typeof forwardedFor === "string" ? forwardedFor.split(",")[0].trim() : undefined) ||
    (typeof headers["x-real-ip"] === "string" ? headers["x-real-ip"].trim() : undefined);

  const isLocalIp =
    !headerIp ||
    headerIp === "::1" ||
    headerIp === "127.0.0.1" ||
    headerIp.startsWith("::ffff:127.");

  const ip =
    (!isLocalIp ? headerIp : undefined) ||
    (typeof clientVisitor.ip === "string" && clientVisitor.ip.trim() ? clientVisitor.ip.trim() : undefined) ||
    "Unknown IP";

  const vercelCity = safeDecode(headers["x-vercel-ip-city"]);
  const vercelCountryCode = safeDecode(headers["x-vercel-ip-country"]);
  const vercelRegionCode = safeDecode(headers["x-vercel-ip-country-region"]);
  const vercelLat = headers["x-vercel-ip-latitude"] ? Number(headers["x-vercel-ip-latitude"]) : undefined;
  const vercelLon = headers["x-vercel-ip-longitude"] ? Number(headers["x-vercel-ip-longitude"]) : undefined;
  const vercelTz = safeDecode(headers["x-vercel-ip-timezone"]);

  const vercelCountry = getCountryName(vercelCountryCode);
  const vercelRegion =
    vercelCountryCode === "IN" && vercelRegionCode && INDIA_STATES[vercelRegionCode.toUpperCase()]
      ? INDIA_STATES[vercelRegionCode.toUpperCase()]
      : vercelRegionCode;

  // Prefer client's rich geo if available, fall back seamlessly to Vercel's built-in Edge Geo headers
  const city = clientVisitor.city || vercelCity || undefined;
  const region = clientVisitor.region || vercelRegion || undefined;
  const country = clientVisitor.country || vercelCountry || undefined;
  const postal = clientVisitor.postal || undefined;
  const isp = clientVisitor.isp || undefined;
  const timezone = clientVisitor.timezone || vercelTz || undefined;
  const lat =
    typeof clientVisitor.lat === "number" && !Number.isNaN(clientVisitor.lat)
      ? clientVisitor.lat
      : typeof vercelLat === "number" && !Number.isNaN(vercelLat)
      ? vercelLat
      : undefined;
  const lon =
    typeof clientVisitor.lon === "number" && !Number.isNaN(clientVisitor.lon)
      ? clientVisitor.lon
      : typeof vercelLon === "number" && !Number.isNaN(vercelLon)
      ? vercelLon
      : undefined;

  const builtLoc = [city, region, country].filter(Boolean).join(", ");
  const location =
    builtLoc ||
    (clientVisitor.location &&
    clientVisitor.location !== "Location unavailable" &&
    clientVisitor.location !== "Location by IP"
      ? clientVisitor.location
      : "Unknown Location");

  return { ip, location, city, region, country, postal, isp, timezone, lat, lon };
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

function isAdminAuthorized(req) {
  const pass = req.headers["x-admin-password"];
  return typeof pass === "string" && pass.trim() === ADMIN_PASSWORD;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const config = getRedisConfig();
  if (!config) {
    return res.status(200).json({
      configured: false,
      message: "Upstash Redis is not connected in Vercel Storage yet.",
    });
  }

  try {
    // ------------------------------------------------------------------
    // GET: Admin dashboard fetch (?action=admin_data)
    // ------------------------------------------------------------------
    if (req.method === "GET") {
      if (!isAdminAuthorized(req)) {
        return res.status(401).json({ configured: true, error: "Unauthorized" });
      }

      const [visits, leads, chats] = await Promise.all([
        redisGetJson(config, KEY_VISITS, []),
        redisGetJson(config, KEY_LEADS, []),
        redisGetJson(config, KEY_CHATS, []),
      ]);

      return res.status(200).json({
        configured: true,
        visits,
        leads,
        chats,
      });
    }

    // ------------------------------------------------------------------
    // POST: Public tracking & Admin mutations
    // ------------------------------------------------------------------
    if (req.method === "POST") {
      const body = parseBody(req);
      const { action } = body;

      // 1. Record a public portfolio visit
      if (action === "record_visit") {
        const geo = extractVisitorGeo(req, body.visitor || {});
        const device = typeof body.device === "string" ? body.device.slice(0, 120) : "Unknown Device";
        const nowStr = formatIST(true);

        const visits = await redisGetJson(config, KEY_VISITS, []);
        const idx = visits.findIndex((v) => v.ip === geo.ip);
        let updatedRecord;

        if (idx >= 0) {
          const prev = visits[idx];
          updatedRecord = {
            ...prev,
            location: geo.location !== "Unknown Location" ? geo.location : prev.location,
            city: geo.city || prev.city,
            region: geo.region || prev.region,
            country: geo.country || prev.country,
            postal: geo.postal || prev.postal,
            isp: geo.isp || prev.isp,
            timezone: geo.timezone || prev.timezone,
            lat: geo.lat ?? prev.lat,
            lon: geo.lon ?? prev.lon,
            visitCount: (prev.visitCount || 0) + 1,
            lastVisit: nowStr,
            device,
            recentTimestamps: [nowStr, ...(prev.recentTimestamps || [])].slice(0, 30),
          };
          visits.splice(idx, 1);
          visits.unshift(updatedRecord);
        } else {
          updatedRecord = {
            ...geo,
            visitCount: 1,
            firstVisit: nowStr,
            lastVisit: nowStr,
            device,
            recentTimestamps: [nowStr],
          };
          visits.unshift(updatedRecord);
        }

        // Keep up to 500 unique IPs
        await redisSetJson(config, KEY_VISITS, visits.slice(0, 500));
        return res.status(200).json({ configured: true, ok: true, record: updatedRecord });
      }

      // 2. Add a new recruiter contact inquiry
      if (action === "add_lead") {
        const incoming = body.lead || {};
        if (!incoming.name || !incoming.email || !incoming.message) {
          return res.status(400).json({ configured: true, error: "Missing required lead fields" });
        }

        const geo = extractVisitorGeo(req, body.visitor || incoming);
        const newLead = {
          id: incoming.id || Date.now().toString(),
          name: String(incoming.name).trim().slice(0, 120),
          email: String(incoming.email).trim().slice(0, 160),
          message: String(incoming.message).trim().slice(0, 3000),
          ...geo,
          date: formatIST(false),
          status: "new",
        };

        const leads = await redisGetJson(config, KEY_LEADS, []);
        leads.unshift(newLead);
        await redisSetJson(config, KEY_LEADS, leads.slice(0, 300));
        return res.status(200).json({ configured: true, ok: true, lead: newLead });
      }

      // 3. Save AI Voice / Chat transcript exchange
      if (action === "save_chat") {
        const userText = String(body.userText || "").trim();
        const assistantReply = String(body.assistantReply || "").trim();
        if (!userText || !assistantReply) {
          return res.status(400).json({ configured: true, error: "Missing chat messages" });
        }

        const geo = extractVisitorGeo(req, body.visitor || {});
        const nowTs = Date.now();
        const timeStr = formatISTTime();
        const dateStr = formatIST(false);

        const newMsgs = [
          { sender: "user", text: userText.slice(0, 2000), timestamp: timeStr },
          { sender: "assistant", text: assistantReply.slice(0, 4000), timestamp: timeStr },
        ];

        const chats = await redisGetJson(config, KEY_CHATS, []);
        const existingSession = chats.find(
          (s) => s.ip === geo.ip && nowTs - Number(s.id) < 45 * 60 * 1000
        );

        if (existingSession) {
          existingSession.messages = [...(existingSession.messages || []), ...newMsgs];
          existingSession.preview = userText.slice(0, 200);
          existingSession.lastActive = timeStr;
          existingSession.location =
            geo.location !== "Unknown Location" ? geo.location : existingSession.location;
          existingSession.city = geo.city || existingSession.city;
          existingSession.region = geo.region || existingSession.region;
          existingSession.country = geo.country || existingSession.country;
          existingSession.isp = geo.isp || existingSession.isp;
          existingSession.postal = geo.postal || existingSession.postal;
          existingSession.timezone = geo.timezone || existingSession.timezone;
          existingSession.lat = geo.lat ?? existingSession.lat;
          existingSession.lon = geo.lon ?? existingSession.lon;
        } else {
          chats.unshift({
            id: nowTs.toString(),
            ...geo,
            date: dateStr,
            lastActive: timeStr,
            preview: userText.slice(0, 200),
            messages: newMsgs,
          });
        }

        await redisSetJson(config, KEY_CHATS, chats.slice(0, 300));
        return res.status(200).json({ configured: true, ok: true });
      }

      // ----------------------------------------------------------------
      // ADMIN-ONLY MUTATIONS (Require valid x-admin-password)
      // ----------------------------------------------------------------
      if (!isAdminAuthorized(req)) {
        return res.status(401).json({ configured: true, error: "Unauthorized" });
      }

      if (action === "toggle_lead") {
        const leads = await redisGetJson(config, KEY_LEADS, []);
        const updated = leads.map((l) =>
          l.id === body.id
            ? { ...l, status: l.status === "new" ? "contacted" : "new" }
            : l
        );
        await redisSetJson(config, KEY_LEADS, updated);
        return res.status(200).json({ configured: true, ok: true, leads: updated });
      }

      if (action === "delete_lead") {
        const leads = await redisGetJson(config, KEY_LEADS, []);
        const updated = leads.filter((l) => l.id !== body.id);
        await redisSetJson(config, KEY_LEADS, updated);
        return res.status(200).json({ configured: true, ok: true, leads: updated });
      }

      if (action === "clear_visits") {
        await redisSetJson(config, KEY_VISITS, []);
        return res.status(200).json({ configured: true, ok: true });
      }

      if (action === "clear_chats") {
        await redisSetJson(config, KEY_CHATS, []);
        return res.status(200).json({ configured: true, ok: true });
      }

      return res.status(400).json({ configured: true, error: "Unknown action" });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("Portfolio API error:", err);
    return res.status(500).json({
      configured: true,
      error: err?.message || "Internal server error",
    });
  }
}

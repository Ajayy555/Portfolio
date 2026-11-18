import { useState, useEffect } from "react";
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Clock,
  LogOut,
  Download,
  Trash2,
  CheckCircle,
  MessageSquare,
  Users,
  Mail,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
  ShieldAlert,
  Globe,
  MapPin,
  Layers,
  Activity,
  Monitor,
  ExternalLink,
  X,
  Wifi,
  Map,
} from "lucide-react";
import {
  StoredVisitRecord,
  VISITS_STORAGE_KEY,
  getStoredVisits,
  buildMapLinks,
  parseLocationParts,
} from "@/utils/visitorTracker";
import {
  fetchAdminDataFromCloud,
  mutateAdminCloud,
} from "@/utils/portfolioApi";

export interface StoredLead {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  ip?: string;
  location?: string;
  city?: string;
  region?: string;
  country?: string;
  isp?: string;
  postal?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  status: "new" | "contacted";
}

export interface StoredChatMessage {
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface StoredChatSession {
  id: string;
  date: string;
  ip?: string;
  location?: string;
  city?: string;
  region?: string;
  country?: string;
  isp?: string;
  postal?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  lastActive?: string;
  preview: string;
  messages: StoredChatMessage[];
}

interface MapModalTarget {
  ip?: string;
  location: string;
  isp?: string;
  postal?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  visitCount?: number;
  sourceLabel?: string;
}

const LEADS_KEY = "portfolio_leads_v2";
const CHAT_KEY = "portfolio_chat_sessions_v2";
const AUTH_EXPIRY_KEY = "portfolio_admin_expiry";
const AUTH_PASS_KEY = "portfolio_admin_pass_session";
const ADMIN_PASSWORD = "Ajay1109";
const SESSION_SECONDS = 300; // 5 minutes = 300 seconds

// Clean up any legacy dummy seed IDs that may already exist in localStorage
const LEGACY_DUMMY_LEAD_IDS = new Set(["lead-1", "lead-2", "seed-101"]);
const LEGACY_DUMMY_CHAT_IDS = new Set(["chat-seed-1", "chat-seed-2", "chat-seed-3"]);

export function AdminPage({ onBack }: { onBack: () => void }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState<number>(SESSION_SECONDS);
  const [activeTab, setActiveTab] = useState<"visits" | "leads" | "chats">("visits");
  const [groupByIp, setGroupByIp] = useState(false);

  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [chats, setChats] = useState<StoredChatSession[]>([]);
  const [visits, setVisits] = useState<StoredVisitRecord[]>([]);
  const [storageMode, setStorageMode] = useState<"checking" | "cloud" | "local">("checking");
  const [isSyncing, setIsSyncing] = useState(false);
  const [expandedChatId, setExpandedChatId] = useState<string | null>(null);
  const [expandedVisitIp, setExpandedVisitIp] = useState<string | null>(null);
  const [mapTarget, setMapTarget] = useState<MapModalTarget | null>(null);

  // Check existing session on mount
  useEffect(() => {
    const expiry = sessionStorage.getItem(AUTH_EXPIRY_KEY);
    const savedPass = sessionStorage.getItem(AUTH_PASS_KEY) || ADMIN_PASSWORD;
    if (expiry) {
      const remainingMs = Number(expiry) - Date.now();
      if (remainingMs > 0) {
        setIsAuthenticated(true);
        setTimeLeft(Math.floor(remainingMs / 1000));
        loadData(savedPass);
      } else {
        sessionStorage.removeItem(AUTH_EXPIRY_KEY);
        sessionStorage.removeItem(AUTH_PASS_KEY);
      }
    }
  }, []);

  // 5-Minute Countdown Timer
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleLogout("Session expired after 5 minutes of security window. Please log in again.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  // Live Cross-Tab & Cloud Auto-Sync: refreshes on storage events, tab focus, and every 15s
  useEffect(() => {
    if (!isAuthenticated) return;

    const triggerSync = () => {
      loadData();
    };

    const handleStorage = (e: StorageEvent) => {
      if (
        !e.key ||
        e.key === LEADS_KEY ||
        e.key === CHAT_KEY ||
        e.key === VISITS_STORAGE_KEY
      ) {
        triggerSync();
      }
    };

    const handleFocusOrVisible = () => {
      if (document.visibilityState === "visible") {
        triggerSync();
      }
    };

    const pollInterval = setInterval(triggerSync, 15000);

    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", triggerSync);
    document.addEventListener("visibilitychange", handleFocusOrVisible);

    return () => {
      clearInterval(pollInterval);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", triggerSync);
      document.removeEventListener("visibilitychange", handleFocusOrVisible);
    };
  }, [isAuthenticated]);

  const loadLocalFallback = () => {
    try {
      const rawLeads = localStorage.getItem(LEADS_KEY);
      if (rawLeads) {
        const parsed: StoredLead[] = JSON.parse(rawLeads);
        const realLeads = Array.isArray(parsed)
          ? parsed.filter((l) => !LEGACY_DUMMY_LEAD_IDS.has(l.id))
          : [];
        if (realLeads.length !== parsed.length) {
          localStorage.setItem(LEADS_KEY, JSON.stringify(realLeads));
        }
        setLeads(realLeads);
      } else {
        setLeads([]);
      }
    } catch (e) {
      console.error(e);
      setLeads([]);
    }

    try {
      const rawChats = localStorage.getItem(CHAT_KEY);
      if (rawChats) {
        const parsed: StoredChatSession[] = JSON.parse(rawChats);
        const realChats = Array.isArray(parsed)
          ? parsed.filter((c) => !LEGACY_DUMMY_CHAT_IDS.has(c.id))
          : [];
        if (realChats.length !== parsed.length) {
          localStorage.setItem(CHAT_KEY, JSON.stringify(realChats));
        }
        setChats(realChats);
      } else {
        setChats([]);
      }
    } catch (e) {
      console.error(e);
      setChats([]);
    }

    try {
      setVisits(getStoredVisits());
    } catch (e) {
      console.error(e);
      setVisits([]);
    }
  };

  const loadData = async (overridePass?: string) => {
    setIsSyncing(true);
    const activePass = overridePass || sessionStorage.getItem(AUTH_PASS_KEY) || ADMIN_PASSWORD;
    try {
      const cloudRes = await fetchAdminDataFromCloud(activePass);
      if (cloudRes.mode === "cloud") {
        setStorageMode("cloud");
        setVisits(cloudRes.visits || []);
        setLeads(cloudRes.leads || []);
        setChats(cloudRes.chats || []);
        setIsSyncing(false);
        return;
      }
      if (cloudRes.mode === "unauthorized") {
        setIsSyncing(false);
        handleLogout("Server rejected admin credentials. Please log in again.");
        return;
      }
    } catch {
      // Fall through to local fallback
    }

    setStorageMode("local");
    loadLocalFallback();
    setIsSyncing(false);
  };

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = password.trim();
    if (trimmed === ADMIN_PASSWORD) {
      const newExpiry = Date.now() + SESSION_SECONDS * 1000;
      sessionStorage.setItem(AUTH_EXPIRY_KEY, newExpiry.toString());
      sessionStorage.setItem(AUTH_PASS_KEY, trimmed);
      setIsAuthenticated(true);
      setTimeLeft(SESSION_SECONDS);
      setError("");
      loadData(trimmed);
    } else {
      setError("Incorrect password");
    }
  };

  const handleExtendSession = () => {
    const newExpiry = Date.now() + SESSION_SECONDS * 1000;
    sessionStorage.setItem(AUTH_EXPIRY_KEY, newExpiry.toString());
    setTimeLeft(SESSION_SECONDS);
  };

  const handleLogout = (msg = "") => {
    sessionStorage.removeItem(AUTH_EXPIRY_KEY);
    sessionStorage.removeItem(AUTH_PASS_KEY);
    setIsAuthenticated(false);
    setTimeLeft(SESSION_SECONDS);
    setPassword("");
    if (msg) setError(msg);
  };

  const toggleLeadStatus = async (id: string) => {
    const updated = leads.map((l) =>
      l.id === id ? { ...l, status: l.status === "new" ? ("contacted" as const) : ("new" as const) } : l
    );
    setLeads(updated);
    localStorage.setItem(LEADS_KEY, JSON.stringify(updated));
    if (storageMode === "cloud") {
      const activePass = sessionStorage.getItem(AUTH_PASS_KEY) || ADMIN_PASSWORD;
      await mutateAdminCloud(activePass, { action: "toggle_lead", id });
    }
  };

  const deleteLead = async (id: string) => {
    if (window.confirm("Delete this recruiter inquiry?")) {
      const updated = leads.filter((l) => l.id !== id);
      setLeads(updated);
      localStorage.setItem(LEADS_KEY, JSON.stringify(updated));
      if (storageMode === "cloud") {
        const activePass = sessionStorage.getItem(AUTH_PASS_KEY) || ADMIN_PASSWORD;
        await mutateAdminCloud(activePass, { action: "delete_lead", id });
      }
    }
  };

  const exportLeadsCSV = () => {
    if (leads.length === 0) {
      alert("No leads to export.");
      return;
    }
    const headers = ["Name,Email,IP,Location,Message,Date,Status\n"];
    const rows = leads.map(
      (l) =>
        `"${l.name}","${l.email}","${l.ip || "N/A"}","${l.location || "N/A"}","${l.message.replace(
          /"/g,
          '""'
        )}","${l.date}","${l.status}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ajay_recruiter_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  const exportChatsJSON = () => {
    if (chats.length === 0) {
      alert("No chat transcripts recorded yet.");
      return;
    }
    const jsonStr = JSON.stringify(chats, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ajay_voice_ai_transcripts_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
  };

  const exportChatsTXT = () => {
    if (chats.length === 0) {
      alert("No chat transcripts recorded yet.");
      return;
    }
    let txt = `====================================================\n`;
    txt += `AJAY • AI VOICE & CHAT CONVERSATION LOGS\n`;
    txt += `Generated: ${new Date().toLocaleString()}\n`;
    txt += `====================================================\n\n`;

    chats.forEach((session, idx) => {
      txt += `[Session #${idx + 1}] Date: ${session.date} | IP: ${session.ip || "Unknown IP"} | Location: ${
        session.location || "N/A"
      }\n`;
      session.messages.forEach((m) => {
        txt += `  [${m.timestamp}] ${m.sender === "user" ? "Recruiter" : "Ajay AI"}: ${m.text}\n`;
      });
      txt += `----------------------------------------------------\n\n`;
    });

    const blob = new Blob([txt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ajay_ai_transcripts_${new Date().toISOString().slice(0, 10)}.txt`;
    link.click();
  };

  const clearChats = async () => {
    if (window.confirm("Are you sure you want to clear all chat conversation records?")) {
      setChats([]);
      localStorage.setItem(CHAT_KEY, JSON.stringify([]));
      if (storageMode === "cloud") {
        const activePass = sessionStorage.getItem(AUTH_PASS_KEY) || ADMIN_PASSWORD;
        await mutateAdminCloud(activePass, { action: "clear_chats" });
      }
    }
  };

  const exportVisitsCSV = () => {
    if (visits.length === 0) {
      alert("No visit records to export.");
      return;
    }
    const headers = [
      "IP Address,Location,ISP,Postal,Timezone,Latitude,Longitude,Visit Count,First Visit,Last Visit,Device\n",
    ];
    const rows = visits.map(
      (v) =>
        `"${v.ip}","${v.location || "Unknown"}","${v.isp || ""}","${v.postal || ""}","${
          v.timezone || ""
        }","${v.lat ?? ""}","${v.lon ?? ""}","${v.visitCount}","${v.firstVisit}","${
          v.lastVisit
        }","${v.device || "Unknown"}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ajay_portfolio_visits_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  const exportVisitsJSON = () => {
    if (visits.length === 0) {
      alert("No visit records to export.");
      return;
    }
    const blob = new Blob([JSON.stringify(visits, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ajay_portfolio_visits_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
  };

  const clearVisits = async () => {
    if (window.confirm("Are you sure you want to clear all IP visit counts and logs?")) {
      setVisits([]);
      localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify([]));
      if (storageMode === "cloud") {
        const activePass = sessionStorage.getItem(AUTH_PASS_KEY) || ADMIN_PASSWORD;
        await mutateAdminCloud(activePass, { action: "clear_visits" });
      }
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const openLocationMap = (
    e: React.MouseEvent,
    target: {
      ip?: string;
      location?: string;
      isp?: string;
      postal?: string;
      timezone?: string;
      lat?: number;
      lon?: number;
      visitCount?: number;
      sourceLabel?: string;
    }
  ) => {
    e.stopPropagation();
    const matchedVisit = target.ip ? visits.find((v) => v.ip === target.ip) : undefined;
    setMapTarget({
      ip: target.ip,
      location: target.location || matchedVisit?.location || "Unknown Location",
      isp: target.isp || matchedVisit?.isp,
      postal: target.postal || matchedVisit?.postal,
      timezone: target.timezone || matchedVisit?.timezone,
      lat: target.lat ?? matchedVisit?.lat,
      lon: target.lon ?? matchedVisit?.lon,
      visitCount: target.visitCount ?? matchedVisit?.visitCount,
      sourceLabel: target.sourceLabel,
    });
  };

  // Group chats by IP address for clustering
  const groupedByIp = chats.reduce<
    Record<
      string,
      {
        location: string;
        city?: string;
        region?: string;
        country?: string;
        isp?: string;
        postal?: string;
        timezone?: string;
        lat?: number;
        lon?: number;
        sessions: StoredChatSession[];
      }
    >
  >((acc, chat) => {
    const ipKey = chat.ip || "127.0.0.1 (Local)";
    if (!acc[ipKey]) {
      acc[ipKey] = {
        location: chat.location || "Unknown Location",
        city: chat.city,
        region: chat.region,
        country: chat.country,
        isp: chat.isp,
        postal: chat.postal,
        timezone: chat.timezone,
        lat: chat.lat,
        lon: chat.lon,
        sessions: [],
      };
    } else {
      if (!acc[ipKey].city && chat.city) acc[ipKey].city = chat.city;
      if (!acc[ipKey].region && chat.region) acc[ipKey].region = chat.region;
      if (!acc[ipKey].country && chat.country) acc[ipKey].country = chat.country;
      if (!acc[ipKey].lat && chat.lat !== undefined) acc[ipKey].lat = chat.lat;
      if (!acc[ipKey].lon && chat.lon !== undefined) acc[ipKey].lon = chat.lon;
      if (!acc[ipKey].isp && chat.isp) acc[ipKey].isp = chat.isp;
    }
    acc[ipKey].sessions.push(chat);
    return acc;
  }, {});

  // Aggregate visits by location for the summary bar
  const locationSummary = Object.values(
    visits.reduce<
      Record<
        string,
        {
          location: string;
          totalVisits: number;
          ipCount: number;
          lat?: number;
          lon?: number;
          isp?: string;
        }
      >
    >((acc, v) => {
      const locKey = v.location || "Unknown Location";
      if (!acc[locKey]) {
        acc[locKey] = {
          location: locKey,
          totalVisits: 0,
          ipCount: 0,
          lat: v.lat,
          lon: v.lon,
          isp: v.isp,
        };
      }
      acc[locKey].totalVisits += v.visitCount;
      acc[locKey].ipCount += 1;
      return acc;
    }, {})
  ).sort((a, b) => b.totalVisits - a.totalVisits);

  const totalVisitsCount = visits.reduce((acc, v) => acc + v.visitCount, 0);
  const allUniqueIps = new Set([
    ...visits.map((v) => v.ip),
    ...Object.keys(groupedByIp),
    ...leads.map((l) => l.ip).filter(Boolean),
  ]);
  const uniqueIpCount = allUniqueIps.size;

  // ----------------------------------------------------------------------
  // VIEW 1: LOGIN SCREEN (/admin unauthenticated)
  // ----------------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-slate-100 p-6 selection:bg-brand-500 selection:text-white">
        {/* Top bar with back button */}
        <div className="max-w-md w-full mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition py-2"
          >
            <ArrowLeft size={16} />
            <span>Return to Portfolio</span>
          </button>
          <span className="text-[11px] font-mono text-slate-500">Route: /admin</span>
        </div>

        {/* Center Card */}
        <div className="max-w-md w-full mx-auto my-12 bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-accent-violet flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-brand-500/20">
              <Lock size={26} />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              Ajay&apos;s Control Room
            </h1>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Private Executive Portal • Inquiries &amp; Voice AI Transcripts
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-red-950/80 border border-red-800/80 text-red-300 text-xs flex items-center gap-2">
              <ShieldAlert size={16} className="text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                  className="w-full px-4 py-3.5 pr-11 rounded-2xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-500 active:scale-[0.99] text-white font-bold text-sm transition shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2"
            >
              <Unlock size={16} />
              <span>Authenticate &amp; Enter Dashboard</span>
            </button>

    
          </form>

          <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span>5-Min Security Session</span>
            </span>
            <span>IP-Grouped Chat Logs</span>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-slate-500">
          Portfolio V2 • Built for Ajay 
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------------
  // VIEW 2: AUTHENTICATED ADMIN DASHBOARD (/admin)
  // ----------------------------------------------------------------------
  const newLeadsCount = leads.filter((l) => l.status === "new").length;
  const totalChatMessages = chats.reduce((acc, c) => acc + c.messages.length, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 border-b border-slate-800 backdrop-blur-xl px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
              title="Return to Portfolio"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-sm text-white tracking-tight">
                  Ajay • Executive Admin
                </span>
                {storageMode === "cloud" ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    ● Cloud Live (Upstash)
                  </span>
                ) : storageMode === "local" ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Local Mode
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-700 text-slate-300 border border-slate-600">
                    Syncing...
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400">
                {storageMode === "cloud"
                  ? "Global cross-browser & cross-device tracking active"
                  : "Connect Upstash Redis in Vercel Storage for global sync"}
              </p>
            </div>
          </div>

          {/* Session Inactivity Timer & Actions */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition ${
                timeLeft < 60
                  ? "bg-red-950/80 border-red-800 text-red-400 animate-pulse"
                  : timeLeft < 120
                  ? "bg-amber-950/80 border-amber-800 text-amber-400"
                  : "bg-slate-800/80 border-slate-700 text-slate-300"
              }`}
              title="5-minute inactivity session"
            >
              <Clock size={14} />
              <span>Session: {formatTimer(timeLeft)}</span>
            </div>

            <button
              onClick={handleExtendSession}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition"
              title="Reset timer to 5 minutes"
            >
              <RefreshCw size={13} />
              <span>+5m</span>
            </button>

            <button
              onClick={() => loadData()}
              disabled={isSyncing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 hover:text-white text-xs font-semibold border border-emerald-800/70 transition disabled:opacity-60"
              title="Refresh latest visits, leads & transcripts"
            >
              <RefreshCw size={13} className={isSyncing ? "animate-spin" : ""} />
              <span className="hidden sm:inline">{isSyncing ? "Syncing..." : "Refresh"}</span>
            </button>

            <button
              onClick={() => handleLogout()}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-red-950/50 hover:bg-red-900/60 border border-red-800/60 text-red-300 text-xs font-bold transition"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Metric Cards Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
              <span>Total Page Visits</span>
              <Activity size={16} className="text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400">{totalVisitsCount}</div>
            <span className="text-[11px] text-slate-500 font-medium">
              Across {visits.length} tracked {visits.length === 1 ? "IP" : "IPs"}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
              <span>Unique Visitor IPs</span>
              <Globe size={16} className="text-blue-400" />
            </div>
            <div className="text-2xl font-black text-blue-400">{uniqueIpCount}</div>
            <span className="text-[11px] text-slate-500 font-medium">Visits, Chats &amp; Leads</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
              <span>Recruiter Inquiries</span>
              <Mail size={16} className="text-brand-400" />
            </div>
            <div className="text-2xl font-black text-white">{leads.length}</div>
            <span className="text-[11px] text-slate-500 font-medium">
              {newLeadsCount} unread / new
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
              <span>AI Conversations</span>
              <MessageSquare size={16} className="text-accent-violet" />
            </div>
            <div className="text-2xl font-black text-accent-violet">{chats.length}</div>
            <span className="text-[11px] text-slate-500 font-medium">
              {totalChatMessages} total messages
            </span>
          </div>
        </div>

        {/* Tab Navigation & Export Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab("visits")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeTab === "visits"
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <Activity size={16} />
              <span>Visit Counts &amp; IPs ({totalVisitsCount})</span>
            </button>

            <button
              onClick={() => setActiveTab("leads")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeTab === "leads"
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <Users size={16} />
              <span>Recruiter Inquiries ({leads.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("chats")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeTab === "chats"
                  ? "bg-brand-600 text-white shadow-md shadow-brand-600/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <Bot size={16} />
              <span>Voice AI Transcripts ({chats.length})</span>
            </button>
          </div>

          {/* Export & View Controls */}
          <div className="flex items-center gap-2">
            {activeTab === "chats" && (
              <button
                onClick={() => setGroupByIp(!groupByIp)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                  groupByIp
                    ? "bg-brand-950 border-brand-700 text-brand-300"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                }`}
                title="Group chats by visitor IP address"
              >
                <Layers size={14} />
                <span>{groupByIp ? "Grouped by IP" : "All Sessions"}</span>
              </button>
            )}

            {activeTab === "visits" ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={exportVisitsCSV}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-700 transition"
                >
                  <Download size={14} />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={exportVisitsJSON}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-700 transition"
                >
                  <Download size={14} />
                  <span>JSON</span>
                </button>
                <button
                  onClick={clearVisits}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-red-950/60 text-slate-400 hover:text-red-300 border border-slate-800 hover:border-red-800 transition"
                  title="Clear All Visit Logs"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ) : activeTab === "leads" ? (
              <button
                onClick={exportLeadsCSV}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-700 transition"
              >
                <Download size={14} />
                <span>Export Leads (CSV)</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={exportChatsTXT}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-700 transition"
                >
                  <Download size={14} />
                  <span>Export TXT</span>
                </button>
                <button
                  onClick={exportChatsJSON}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border border-slate-700 transition"
                >
                  <Download size={14} />
                  <span>JSON</span>
                </button>
                <button
                  onClick={clearChats}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-red-950/60 text-slate-400 hover:text-red-300 border border-slate-800 hover:border-red-800 transition"
                  title="Clear All Chat Records"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* TAB 0: VISIT COUNTS & IP ANALYTICS */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === "visits" && (
          <div className="space-y-4">
            {/* Location-wise Summary Bar */}
            {locationSummary.length > 0 && (
              <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Map size={13} className="text-blue-400" />
                    <span>Visits by Location (Click any location for Map View)</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {locationSummary.length} {locationSummary.length === 1 ? "Location" : "Locations"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {locationSummary.map((loc) => (
                    <button
                      key={loc.location}
                      type="button"
                      onClick={(e) =>
                        openLocationMap(e, {
                          location: loc.location,
                          lat: loc.lat,
                          lon: loc.lon,
                          isp: loc.isp,
                          visitCount: loc.totalVisits,
                          sourceLabel: "Location Summary",
                        })
                      }
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-blue-950/60 border border-slate-800 hover:border-blue-700/70 text-xs transition group"
                      title="Click to view location on map"
                    >
                      <MapPin size={13} className="text-blue-400 group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-slate-200 group-hover:text-white">
                        {loc.location}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {loc.totalVisits} {loc.totalVisits === 1 ? "visit" : "visits"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {visits.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-900/50 border border-slate-800 text-slate-400">
                <Activity size={32} className="mx-auto mb-3 opacity-40" />
                <p className="font-bold text-sm text-slate-300">No Portfolio Visits Recorded Yet</p>
                <p className="text-xs mt-1">
                  Open the main portfolio page (&quot;/&quot;) and every visit will be logged here with IP, location, and visit count.
                </p>
              </div>
            ) : (
              visits.map((visit) => {
                const isExpanded = expandedVisitIp === visit.ip;
                const locParts = parseLocationParts(visit);
                return (
                  <div
                    key={visit.ip}
                    className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 overflow-hidden transition"
                  >
                    <div
                      onClick={() => setExpandedVisitIp(isExpanded ? null : visit.ip)}
                      className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition"
                    >
                      <div className="flex items-start gap-3.5 flex-1">
                        <div className="w-11 h-11 rounded-xl bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Globe size={20} />
                        </div>
                        <div className="space-y-2 flex-1">
                          {/* Row 1: IP + Visit Count + Map Button */}
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono font-bold text-sm sm:text-base text-white">
                              IP: {visit.ip}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                              {visit.visitCount} {visit.visitCount === 1 ? "Visit" : "Visits"}
                            </span>
                            <button
                              type="button"
                              onClick={(e) =>
                                openLocationMap(e, {
                                  ip: visit.ip,
                                  location: visit.location,
                                  isp: visit.isp,
                                  postal: visit.postal,
                                  timezone: visit.timezone,
                                  lat: visit.lat,
                                  lon: visit.lon,
                                  visitCount: visit.visitCount,
                                  sourceLabel: "Visit Count Log",
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-600/20 hover:bg-blue-600/35 text-blue-300 border border-blue-500/40 text-[11px] font-bold transition"
                              title="Click to open interactive Map View"
                            >
                              <Map size={11} />
                              <span>Map View</span>
                            </button>
                          </div>

                          {/* Row 2: Explicit City / State / Country / PIN pills right on the card */}
                          <div className="flex items-center gap-2 flex-wrap text-xs">
                            {locParts.city && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200 font-medium">
                                <MapPin size={11} className="text-blue-400" />
                                <span className="text-slate-500">City:</span>
                                <span className="font-semibold text-white">{locParts.city}</span>
                              </span>
                            )}
                            {locParts.state && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200 font-medium">
                                <span className="text-slate-500">State:</span>
                                <span className="font-semibold text-white">{locParts.state}</span>
                              </span>
                            )}
                            {locParts.country && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200 font-medium">
                                <span className="text-slate-500">Country:</span>
                                <span className="font-semibold text-white">{locParts.country}</span>
                              </span>
                            )}
                            {!locParts.city && !locParts.state && !locParts.country && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                <MapPin size={11} className="text-blue-400" />
                                <span>{visit.location}</span>
                              </span>
                            )}
                            {visit.postal && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300">
                                <span className="text-slate-500">PIN:</span> {visit.postal}
                              </span>
                            )}
                          </div>

                          {/* Row 3: ISP & Device */}
                          <div className="flex items-center gap-3 flex-wrap text-[11px] text-slate-400">
                            {visit.isp && (
                              <span
                                className="inline-flex items-center gap-1 text-amber-300/90"
                                title="IP geolocation reflects ISP routing gateway"
                              >
                                <Wifi size={12} className="text-amber-400" />
                                <span>{visit.isp}</span>
                                <span className="text-[10px] text-slate-500">(ISP Approx.)</span>
                              </span>
                            )}
                            {visit.device && (
                              <span className="inline-flex items-center gap-1 text-slate-500">
                                <Monitor size={12} />
                                <span>{visit.device}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between lg:justify-end gap-5 text-xs shrink-0">
                        <div className="text-left lg:text-right font-mono space-y-0.5">
                          <div className="text-slate-300">
                            <span className="text-slate-500">Last:</span> {visit.lastVisit}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            <span>First:</span> {visit.firstVisit}
                          </div>
                        </div>
                        <span className="text-xs font-bold text-brand-400 shrink-0">
                          {isExpanded ? "▲ Hide" : "▼ History"}
                        </span>
                      </div>
                    </div>

                    {isExpanded && visit.recentTimestamps && visit.recentTimestamps.length > 0 && (
                      <div className="px-5 py-4 bg-slate-950/70 border-t border-slate-800/80 space-y-3">
                        {(visit.timezone || (visit.lat !== undefined && visit.lon !== undefined)) && (
                          <div className="flex items-center gap-4 flex-wrap text-[11px] font-mono text-slate-400 pb-2 border-b border-slate-800/80">
                            {visit.timezone && <span>Timezone: {visit.timezone}</span>}
                            {visit.lat !== undefined && visit.lon !== undefined && (
                              <span>
                                Coords: {visit.lat.toFixed(4)}, {visit.lon.toFixed(4)}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={(e) =>
                                openLocationMap(e, {
                                  ip: visit.ip,
                                  location: visit.location,
                                  isp: visit.isp,
                                  postal: visit.postal,
                                  timezone: visit.timezone,
                                  lat: visit.lat,
                                  lon: visit.lon,
                                  visitCount: visit.visitCount,
                                  sourceLabel: "Visit Count Log",
                                })
                              }
                              className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1"
                            >
                              <Map size={12} />
                              <span>Open Map Preview</span>
                            </button>
                          </div>
                        )}
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                            Recent Visit Timestamps (Last {visit.recentTimestamps.length})
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {visit.recentTimestamps.map((ts, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                              >
                                #{visit.visitCount - idx} • {ts}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: RECRUITER INQUIRIES */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === "leads" && (
          <div className="space-y-4">
            {leads.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-900/50 border border-slate-800 text-slate-400">
                <Mail size={32} className="mx-auto mb-3 opacity-40" />
                <p className="font-bold text-sm text-slate-300">No Inquiries Recorded Yet</p>
                <p className="text-xs mt-1">Submitted messages via the contact form will appear here.</p>
              </div>
            ) : (
              leads.map((lead) => {
                const leadLoc = parseLocationParts(lead);
                return (
                <div
                  key={lead.id}
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition flex flex-col md:flex-row md:items-start justify-between gap-5"
                >
                  <div className="flex-1 space-y-2.5">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-base text-white">{lead.name}</h3>
                      <a
                        href={`mailto:${lead.email}`}
                        className="text-xs font-semibold text-brand-400 hover:underline flex items-center gap-1"
                      >
                        <Mail size={13} />
                        <span>{lead.email}</span>
                      </a>
                      <span className="text-[11px] text-slate-500 font-mono">{lead.date}</span>
                    </div>

                    {/* Explicit IP, City, State, Country & Map View row */}
                    {(lead.ip || lead.location) && (
                      <div className="flex items-center gap-2 flex-wrap text-[11px]">
                        {lead.ip && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono bg-slate-800 text-blue-300 border border-slate-700">
                            <Globe size={10} className="text-blue-400" />
                            <span>{lead.ip}</span>
                          </span>
                        )}
                        {leadLoc.city && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                            <MapPin size={10} className="text-emerald-400" />
                            <span className="text-slate-500">City:</span>
                            <span className="font-semibold text-white">{leadLoc.city}</span>
                          </span>
                        )}
                        {leadLoc.state && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                            <span className="text-slate-500">State:</span>
                            <span className="font-semibold text-white">{leadLoc.state}</span>
                          </span>
                        )}
                        {leadLoc.country && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                            <span className="text-slate-500">Country:</span>
                            <span className="font-semibold text-white">{leadLoc.country}</span>
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) =>
                            openLocationMap(e, {
                              ip: lead.ip,
                              location: lead.location,
                              isp: lead.isp,
                              postal: lead.postal,
                              timezone: lead.timezone,
                              lat: lead.lat,
                              lon: lead.lon,
                              sourceLabel: `Inquiry from ${lead.name}`,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-600/20 hover:bg-blue-600/35 text-blue-300 border border-blue-500/40 font-bold transition"
                          title="Click to view location on Map"
                        >
                          <Map size={10} />
                          <span>Map View</span>
                        </button>
                      </div>
                    )}

                    <p className="text-sm text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 leading-relaxed font-normal whitespace-pre-wrap">
                      {lead.message}
                    </p>
                  </div>

                  {/* Actions on Lead */}
                  <div className="flex items-center md:flex-col gap-2 shrink-0 md:items-end">
                    <button
                      onClick={() => toggleLeadStatus(lead.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        lead.status === "new"
                          ? "bg-emerald-950/80 text-emerald-400 border-emerald-800 hover:bg-emerald-900/80"
                          : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
                      }`}
                    >
                      {lead.status === "new" ? "● Mark as Contacted" : "✓ Contacted"}
                    </button>

                    <button
                      onClick={() => deleteLead(lead.id)}
                      className="p-2 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-950/40 transition"
                      title="Delete inquiry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                );
              })
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: AI VOICE & CHAT TRANSCRIPTS */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === "chats" && (
          <div className="space-y-4">
            {chats.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-900/50 border border-slate-800 text-slate-400">
                <Bot size={32} className="mx-auto mb-3 opacity-40" />
                <p className="font-bold text-sm text-slate-300">No Chat Transcripts Logged</p>
                <p className="text-xs mt-1">
                  Conversations recruiters have with Ajay&apos;s Voice AI will be recorded here automatically.
                </p>
              </div>
            ) : groupByIp ? (
              /* Grouped by IP View */
              Object.entries(groupedByIp).map(([ip, group]) => {
                const groupLoc = parseLocationParts(group);
                return (
                <div key={ip} className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden mb-4">
                  {/* IP Group Header */}
                  <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-800/80 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-800/60 text-blue-400 flex items-center justify-center shrink-0">
                        <Globe size={18} />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-bold text-sm text-white">IP: {ip}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                            {group.sessions.length} {group.sessions.length === 1 ? "Session" : "Sessions"}
                          </span>
                          <button
                            type="button"
                            onClick={(e) =>
                              openLocationMap(e, {
                                ip,
                                location: group.location,
                                isp: group.isp,
                                postal: group.postal,
                                timezone: group.timezone,
                                lat: group.lat,
                                lon: group.lon,
                                sourceLabel: "Voice AI Transcript (IP Group)",
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-600/20 hover:bg-blue-600/35 text-blue-300 border border-blue-500/40 text-[10px] font-bold transition"
                            title="Click to open Map View"
                          >
                            <Map size={10} />
                            <span>Map View</span>
                          </button>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap text-[11px]">
                          {groupLoc.city && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                              <MapPin size={10} className="text-emerald-400" />
                              <span className="text-slate-500">City:</span>
                              <span className="font-semibold text-white">{groupLoc.city}</span>
                            </span>
                          )}
                          {groupLoc.state && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                              <span className="text-slate-500">State:</span>
                              <span className="font-semibold text-white">{groupLoc.state}</span>
                            </span>
                          )}
                          {groupLoc.country && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                              <span className="text-slate-500">Country:</span>
                              <span className="font-semibold text-white">{groupLoc.country}</span>
                            </span>
                          )}
                          {!groupLoc.city && !groupLoc.state && !groupLoc.country && (
                            <span className="text-slate-400 inline-flex items-center gap-1">
                              <MapPin size={10} className="text-emerald-400" />
                              <span>{group.location}</span>
                            </span>
                          )}
                          {group.isp && (
                            <span className="inline-flex items-center gap-1 text-amber-300/90">
                              <Wifi size={11} className="text-amber-400" />
                              <span>{group.isp}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-slate-400 font-mono">
                      Total Messages:{" "}
                      <span className="text-white font-bold">
                        {group.sessions.reduce((acc, s) => acc + s.messages.length, 0)}
                      </span>
                    </div>
                  </div>

                  {/* Sessions inside this IP */}
                  <div className="p-4 space-y-3 bg-slate-950/40">
                    {group.sessions.map((session, sIdx) => {
                      const isExpanded = expandedChatId === session.id;
                      return (
                        <div
                          key={session.id}
                          className="rounded-xl bg-slate-900/90 border border-slate-800/80 overflow-hidden"
                        >
                          <div
                            onClick={() => setExpandedChatId(isExpanded ? null : session.id)}
                            className="px-5 py-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-800/60 transition"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs font-bold text-slate-300">
                                Session #{group.sessions.length - sIdx}
                              </span>
                              <span className="text-[11px] text-slate-500 font-mono">
                                ({session.date})
                              </span>
                              <span className="text-xs text-slate-400 truncate max-w-sm hidden sm:inline">
                                &mdash; &quot;{session.preview}&quot;
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[11px] font-mono text-slate-400">
                                {session.messages.length} msgs
                              </span>
                              <span className="text-xs text-brand-400 font-bold">
                                {isExpanded ? "▲ Hide" : "▼ View"}
                              </span>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="p-5 bg-slate-950/80 border-t border-slate-800 space-y-3">
                              {session.messages.map((m, mIdx) => (
                                <div
                                  key={mIdx}
                                  className={`flex gap-3 text-xs leading-relaxed ${
                                    m.sender === "user" ? "justify-end" : "justify-start"
                                  }`}
                                >
                                  {m.sender === "assistant" && (
                                    <div className="w-6 h-6 rounded-lg bg-brand-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                                      <Sparkles size={12} />
                                    </div>
                                  )}

                                  <div
                                    className={`max-w-xl p-3.5 rounded-2xl ${
                                      m.sender === "user"
                                        ? "bg-brand-600 text-white rounded-br-none"
                                        : "bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-3 text-[10px] opacity-75 mb-1 font-semibold">
                                      <span>
                                        {m.sender === "user" ? `Recruiter (${ip})` : "Ajay Voice AI"}
                                      </span>
                                      <span>{m.timestamp}</span>
                                    </div>
                                    <p className="text-xs whitespace-pre-wrap">{m.text}</p>
                                  </div>

                                  {m.sender === "user" && (
                                    <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                                      <User size={12} />
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                );
              })
            ) : (
              /* All Sessions Chronological View */
              chats.map((session, index) => {
                const isExpanded = expandedChatId === session.id || index === 0;
                const sessionLoc = parseLocationParts(session);
                return (
                  <div
                    key={session.id}
                    className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden"
                  >
                    {/* Session Header */}
                    <div
                      onClick={() => setExpandedChatId(isExpanded ? null : session.id)}
                      className="px-6 py-4 bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-800/80 transition"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-xl bg-brand-950 border border-brand-800/60 flex items-center justify-center text-brand-400 shrink-0 mt-0.5">
                          <Bot size={16} />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-sm text-white">
                              Session #{chats.length - index}
                            </span>
                            <span className="text-[11px] text-slate-500 font-mono">
                              {session.date}
                            </span>
                            {session.ip && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-800 text-blue-300 border border-slate-700">
                                <Globe size={10} className="text-blue-400" />
                                <span>{session.ip}</span>
                              </span>
                            )}
                            {(session.ip || session.location) && (
                              <button
                                type="button"
                                onClick={(e) =>
                                  openLocationMap(e, {
                                    ip: session.ip,
                                    location: session.location,
                                    isp: session.isp,
                                    postal: session.postal,
                                    timezone: session.timezone,
                                    lat: session.lat,
                                    lon: session.lon,
                                    sourceLabel: `Voice AI Transcript #${chats.length - index}`,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-600/20 hover:bg-blue-600/35 text-blue-300 border border-blue-500/40 transition"
                                title="Click to open Location on Map"
                              >
                                <Map size={10} />
                                <span>Map View</span>
                              </button>
                            )}
                          </div>

                          {/* Explicit City / State / Country / ISP outside on the transcript card */}
                          {(sessionLoc.city || sessionLoc.state || sessionLoc.country || session.location || session.isp) && (
                            <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
                              {sessionLoc.city && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                                  <MapPin size={10} className="text-emerald-400" />
                                  <span className="text-slate-500">City:</span>
                                  <span className="font-semibold text-white">{sessionLoc.city}</span>
                                </span>
                              )}
                              {sessionLoc.state && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                                  <span className="text-slate-500">State:</span>
                                  <span className="font-semibold text-white">{sessionLoc.state}</span>
                                </span>
                              )}
                              {sessionLoc.country && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                                  <span className="text-slate-500">Country:</span>
                                  <span className="font-semibold text-white">{sessionLoc.country}</span>
                                </span>
                              )}
                              {!sessionLoc.city && !sessionLoc.state && !sessionLoc.country && session.location && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300">
                                  <MapPin size={10} className="text-emerald-400" />
                                  <span>{session.location}</span>
                                </span>
                              )}
                              {session.isp && (
                                <span className="inline-flex items-center gap-1 text-amber-300/90 ml-1">
                                  <Wifi size={10} className="text-amber-400" />
                                  <span>{session.isp}</span>
                                </span>
                              )}
                            </div>
                          )}

                          <p className="text-xs text-slate-400 truncate max-w-md">
                            &quot;{session.preview}&quot;
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                          {session.messages.length} messages
                        </span>
                        <span className="text-xs text-slate-400 font-bold">
                          {isExpanded ? "▲ Hide" : "▼ View Log"}
                        </span>
                      </div>
                    </div>

                    {/* Dialogue Transcript */}
                    {isExpanded && (
                      <div className="p-6 bg-slate-950/70 border-t border-slate-800/80 space-y-3">
                        {session.messages.map((m, mIdx) => (
                          <div
                            key={mIdx}
                            className={`flex gap-3 text-xs leading-relaxed ${
                              m.sender === "user" ? "justify-end" : "justify-start"
                            }`}
                          >
                            {m.sender === "assistant" && (
                              <div className="w-6 h-6 rounded-lg bg-brand-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                                <Sparkles size={12} />
                              </div>
                            )}

                            <div
                              className={`max-w-xl p-3.5 rounded-2xl ${
                                m.sender === "user"
                                  ? "bg-brand-600 text-white rounded-br-none"
                                  : "bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3 text-[10px] opacity-75 mb-1 font-semibold">
                                <span>
                                  {m.sender === "user"
                                    ? `Recruiter (${session.ip || "User"})`
                                    : "Ajay Voice AI"}
                                </span>
                                <span>{m.timestamp}</span>
                              </div>
                              <p className="text-xs whitespace-pre-wrap">{m.text}</p>
                            </div>

                            {m.sender === "user" && (
                              <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                                <User size={12} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>

      {/* Interactive IP Location Map Preview Modal */}
      {mapTarget && (() => {
        const { embedUrl, externalUrl, hasCoords } = buildMapLinks(mapTarget);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setMapTarget(null)}
          >
            <div
              className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-white">
                      <MapPin size={17} className="text-blue-400" />
                      <span>{mapTarget.location}</span>
                    </span>
                    {mapTarget.sourceLabel && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                        {mapTarget.sourceLabel}
                      </span>
                    )}
                    {typeof mapTarget.visitCount === "number" && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {mapTarget.visitCount} {mapTarget.visitCount === 1 ? "Visit" : "Visits"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-wrap mt-1.5 text-xs font-mono text-slate-400">
                    {mapTarget.ip && (
                      <span className="inline-flex items-center gap-1 text-blue-300">
                        <Globe size={12} />
                        <span>{mapTarget.ip}</span>
                      </span>
                    )}
                    {mapTarget.isp && (
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Wifi size={12} />
                        <span>{mapTarget.isp}</span>
                      </span>
                    )}
                    {mapTarget.postal && <span>PIN: {mapTarget.postal}</span>}
                    {mapTarget.timezone && <span>TZ: {mapTarget.timezone}</span>}
                    {hasCoords && (
                      <span>
                        ({mapTarget.lat!.toFixed(4)}, {mapTarget.lon!.toFixed(4)})
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMapTarget(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition shrink-0"
                  aria-label="Close map modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Embedded Interactive Map */}
              <div className="relative w-full h-[360px] sm:h-[420px] bg-slate-950">
                <iframe
                  title={`Map location for ${mapTarget.location}`}
                  src={embedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3.5 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  Approximate city/ISP-level geolocation derived from visitor IP address.
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition"
                  >
                    <ExternalLink size={13} />
                    <span>Open in Google Maps</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setMapTarget(null)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

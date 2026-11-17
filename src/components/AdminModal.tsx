import { useState, useEffect } from "react";
import { Lock, X, Download, Trash2, CheckCircle, Users, Mail, Clock, Eye, ShieldAlert } from "lucide-react";

export interface StoredLead {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  status: "new" | "contacted";
}

const STORAGE_KEY = "portfolio_leads_v2";
const ADMIN_PASS = "Ajay1109";

export function AdminModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<StoredLead[]>([]);

  useEffect(() => {
    if (isOpen) {
      const isAuth = sessionStorage.getItem("portfolio_admin_auth") === "true";
      if (isAuth) {
        setIsAuthenticated(true);
        loadLeads();
      }
    }
  }, [isOpen]);

  const loadLeads = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data && JSON.parse(data).length > 0) {
        setLeads(JSON.parse(data));
      } else {
        // Sample starter lead demonstrating system capabilities
        const initialSeed: StoredLead[] = [
          {
            id: "seed-101",
            name: "Alex Rivera",
            email: "alex.rivera@techventures.io",
            message: "Hi Ajay, loved your Rexpt AI Receptionist demo and your work at DesignersX! We have an immediate Full-Stack MERN role building an AI-integrated web app. Let's schedule a quick call.",
            date: "Nov 17, 2026, 04:30 PM",
            status: "new",
          },
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSeed));
        setLeads(initialSeed);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      setIsAuthenticated(true);
      setError("");
      sessionStorage.setItem("portfolio_admin_auth", "true");
      loadLeads();
    } else {
      setError("Incorrect password! ");
    }
  };

  const toggleStatus = (id: string) => {
    const updated = leads.map((l) =>
      l.id === id ? { ...l, status: l.status === "new" ? ("contacted" as const) : ("new" as const) } : l
    );
    setLeads(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const deleteLead = (id: string) => {
    if (confirm("Delete this lead record?")) {
      const updated = leads.filter((l) => l.id !== id);
      setLeads(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  };

  const exportCSV = () => {
    if (leads.length === 0) {
      alert("No leads to export yet.");
      return;
    }
    const headers = ["Name,Email,Message,Date,Status\n"];
    const rows = leads.map(
      (l) => `"${l.name}","${l.email}","${l.message.replace(/"/g, '""')}","${l.date}","${l.status}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ajay_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-xs">
              <Lock size={15} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Ajay&apos;s Private Lead Control Room
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Persistent local inquiry records &amp; lead tracking
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
              <Lock size={22} />
            </div>
            <h4 className="font-extrabold text-xl text-slate-900 dark:text-white">
              Unlock Private CMS
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
              Enter your admin security password to inspect submitted inquiries and recruiter messages.
            </p>

            <form onSubmit={handleLogin} className="mt-6 w-full max-w-sm space-y-3">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password "
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
              {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition shadow-sm"
              >
                Authenticate &amp; Open Leads
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 block">Total Inquiries</span>
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 block">
                  {leads.length}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800">
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 block">New Unread</span>
                <span className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-1 block">
                  {leads.filter((l) => l.status === "new").length}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800">
                <span className="text-[11px] font-bold text-brand-600 dark:text-brand-400 block">Contacted</span>
                <span className="text-2xl font-extrabold text-brand-700 dark:text-brand-300 mt-1 block">
                  {leads.filter((l) => l.status === "contacted").length}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 block">Data Export</span>
                  <span className="text-xs font-semibold text-purple-800 dark:text-purple-300 mt-1 block">CSV / Excel</span>
                </div>
                <button
                  onClick={exportCSV}
                  className="p-2.5 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition"
                  title="Export Leads CSV"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>

            {/* Leads Table */}
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-3.5">Name</th>
                    <th className="p-3.5">Email</th>
                    <th className="p-3.5">Message Preview</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {leads.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400">
                        No inquiry messages recorded yet. Submit the contact form to see new entries here!
                      </td>
                    </tr>
                  ) : (
                    leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                        <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                          {lead.name}
                        </td>
                        <td className="p-3.5 font-mono text-brand-600 dark:text-brand-400">
                          <a href={`mailto:${lead.email}`} className="hover:underline">
                            {lead.email}
                          </a>
                        </td>
                        <td className="p-3.5 max-w-xs truncate text-slate-600 dark:text-slate-300" title={lead.message}>
                          {lead.message}
                        </td>
                        <td className="p-3.5 text-slate-400 font-mono text-[11px]">
                          {lead.date}
                        </td>
                        <td className="p-3.5">
                          <button
                            onClick={() => toggleStatus(lead.id)}
                            className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition ${
                              lead.status === "new"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300"
                                : "bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-400"
                            }`}
                          >
                            {lead.status === "new" ? "● New Lead" : "✓ Contacted"}
                          </button>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => deleteLead(lead.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 transition"
                            title="Delete Lead"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

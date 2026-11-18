import { useState } from "react";
import { Mail, MessageCircle, Download, Send, CheckCircle2, ArrowUpRight, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getVisitorInfo } from "@/utils/visitorTracker";
import { postLeadToCloud } from "@/utils/portfolioApi";

export function Contact() {
  const { profile } = portfolioData;
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setLoading(true);

    // 1. Store lead with visitor IP & location for Admin Panel and CSV export
    try {
      const visitor = await getVisitorInfo();
      const newLead = {
        id: Date.now().toString(),
        name: formState.name.trim(),
        email: formState.email.trim(),
        message: formState.message.trim(),
        ip: visitor.ip,
        location: visitor.location,
        city: visitor.city,
        region: visitor.region,
        country: visitor.country,
        isp: visitor.isp,
        postal: visitor.postal,
        timezone: visitor.timezone,
        lat: visitor.lat,
        lon: visitor.lon,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "new" as const,
      };
      const existingRaw = localStorage.getItem("portfolio_leads_v2");
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem("portfolio_leads_v2", JSON.stringify([newLead, ...existing]));

      // Persist globally to Upstash Redis via /api/portfolio before opening mailto
      await postLeadToCloud(
        {
          id: newLead.id,
          name: newLead.name,
          email: newLead.email,
          message: newLead.message,
        },
        visitor
      );
    } catch (err) {
      console.error("Failed to store lead locally:", err);
    }

    // 2. Open email client via mailto
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Hi Ajay,\n\n${formState.message}\n\nSender Details:\nName: ${formState.name}\nEmail: ${formState.email}\nSent via Portfolio Contact Form`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormState({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Direct Channels */}
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Hire · Immediate Joiner</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Let&apos;s Connect &amp; Collaborate
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Whether you are hiring for a full-time MERN stack role, need an AI receptionist SaaS built, or want to discuss technical architecture — reach out directly.
            </p>

            {/* Direct Channel Cards */}
            <div className="mt-8 space-y-3">
              {/* WhatsApp */}
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      WhatsApp Direct (Fastest)
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {profile.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-emerald-600 transition" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-600 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200 dark:border-brand-800">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Email Ajay
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {profile.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-brand-600 transition" />
              </a>

              {/* LinkedIn */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm border border-blue-200 dark:border-blue-800">
                    in
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      LinkedIn Profile
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      ajay-sood-7b4637308
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-blue-600 transition" />
              </a>

              {/* GitHub */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                    <Github size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      GitHub Repositories
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                      github.com/Ajayy555
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-slate-600 transition" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-4 flex-wrap">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-bold text-xs hover:opacity-90 transition shadow-sm"
              >
                <Download size={15} />
                <span>Download Ajay&apos;s Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="bg-slate-50/70 dark:bg-slate-900/60 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-xl tracking-tight">
                Send Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-normal">
                Saves to Ajay&apos;s inquiry inbox and triggers your email client directly.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter or Founder Name"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell Ajay about your role, startup, or SaaS project..."
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-brand-600 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-brand-400 font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                >
                  <Send size={15} />
                  <span>{loading ? "Recording Inquiry..." : "Send Message & Save"}</span>
                </button>
              </form>

              {submitted && (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    <span>Inquiry Recorded Successfully!</span>
                  </div>
                  <p className="text-emerald-700 dark:text-emerald-400 leading-relaxed">
                    Your message has been securely recorded to Ajay&apos;s lead dashboard and your mail client opened. For an immediate response, you can also reach Ajay on WhatsApp at <strong>+91 8054226467</strong>.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Location: Chandigarh / Mohali</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Immediate Joiner</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import { Download, Sparkles, MapPin, ArrowUpRight, MessageCircle, CheckCircle2, ShieldCheck, Terminal, Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const ROLES = [
  "MERN Stack Specialist",
  "AI Receptionist SaaS Architect",
  "Realtime Dashboard Engineer",
  "Full Stack TypeScript Builder",
];

export function Hero({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  const { profile } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-300/30 via-accent-violet/20 to-accent-cyan/20 blur-3xl -z-10 rounded-full pointer-events-none dark:from-brand-900/40 dark:via-accent-violet/20 dark:to-accent-cyan/10" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
          {/* Content Column */}
          <div className="flex flex-col items-start">
            {/* Status pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                {profile.availability}
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800">
                <MapPin size={12} className="text-slate-500 dark:text-slate-400" />
                {profile.location}
              </span>

              <button
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800/80 hover:bg-brand-100 dark:hover:bg-brand-900/60 transition shadow-2xs group"
              >
                <Sparkles size={12} className="text-brand-600 dark:text-brand-400 group-hover:rotate-12 transition-transform" />
                <span>Ask AI Representative</span>
              </button>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Engineering high-scale{" "}
              <span className="text-shimmer">
                MERN &amp; AI
              </span>{" "}
              applications.
            </h1>

            {/* Dynamic Role pill */}
            <div className="mt-4 flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Focus:
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/80 px-2.5 py-1 rounded-lg border border-brand-200/80 dark:border-brand-800/60 transition-all duration-300">
                {ROLES[roleIndex]}
              </span>
            </div>

            {/* Subtitle / Narrative */}
            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-normal">
              {profile.bio}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 font-bold text-xs sm:text-sm transition-all shadow-sm hover:shadow-md group"
              >
                <span>View Case Studies</span>
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/70 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60 font-semibold text-xs sm:text-sm border border-emerald-200 dark:border-emerald-800/80 transition-all shadow-2xs"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Direct</span>
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 font-semibold text-xs sm:text-sm border border-slate-200 dark:border-slate-800 transition-all shadow-2xs"
              >
                <Download size={15} />
                <span>Resume (PDF)</span>
              </a>
            </div>

            {/* Confidence Metrics Grid */}
            <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-6 w-full">
              {profile.metrics.map((metric, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1 leading-snug">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Visual Card Column */}
          <div className="relative mx-auto lg:mx-0 w-full max-w-[340px]">
            {/* Glowing backlight */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-500 via-accent-violet to-accent-cyan rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition-opacity" />

            <div className="relative rounded-2xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden">
              {/* Photo Frame */}
              <div className="relative w-full aspect-[4/4.2] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />

                {/* Live Engineering Badges */}
                <div className="absolute top-3 left-3 bg-slate-950/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 text-[11px] font-bold text-white shadow-xs">
                  <Terminal size={12} className="text-brand-400" />
                  <span>Full Stack Dev</span>
                </div>

                <div className="absolute bottom-3 right-3 bg-emerald-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-500/30 flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Immediate Joiner</span>
                </div>
              </div>

              {/* Card Meta details */}
              <div className="p-3 pt-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {profile.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      DesignersX Pvt Ltd (Mohali)
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                    SDE-1
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 size={13} /> 1.5+ Yrs Production Exp
                  </span>
                  <span className="text-slate-400 font-mono text-[11px]">Chandigarh</span>
                </div>
              </div>
            </div>

            {/* Voice AI Prompt Interactive Pill */}
            <button
              onClick={onOpenAssistant}
              className="absolute -bottom-5 -left-4 sm:-bottom-5 sm:-left-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-3.5 border border-brand-200/80 dark:border-brand-800 shadow-xl flex items-center gap-3 hover:scale-105 transition-all text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-violet text-white flex items-center justify-center shadow-md shadow-brand-500/20 group-hover:rotate-12 transition-transform">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Try AI Voice Assistant
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Ask about Rexpt, skills &amp; hiring
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

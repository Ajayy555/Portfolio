import { ArrowRight, CheckCircle2, Flame, Sparkles, Target, Zap, Clock, ShieldCheck, MessageCircle, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function OpportunitySection() {
  const { profile } = portfolioData;

  const scrollToContact = (customMessage?: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      if (customMessage) {
        setTimeout(() => {
          const textarea = contactSection.querySelector("textarea");
          if (textarea) {
            textarea.value = customMessage;
            textarea.focus();
            textarea.dispatchEvent(new Event("input", { bubbles: true }));
          }
        }, 600);
      }
    }
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-brand-500/10 dark:bg-brand-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Pitch Card Container */}
        <div className="rounded-3xl p-8 sm:p-12 bg-white/90 dark:bg-slate-900/90 border border-brand-200/80 dark:border-brand-900/60 shadow-xl shadow-brand-500/5 backdrop-blur-xl">
          <div className="max-w-3xl">
            {/* High-Impact Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800/80 mb-4">
              <Flame size={14} className="text-orange-500 animate-bounce" />
              <span>BET ON DRIVE &amp; EXECUTION · IMMEDIATE JOINER</span>
            </div>

            {/* Core Headline */}
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Give Me A Problem —{" "}
              <span className="bg-gradient-to-r from-brand-600 via-indigo-500 to-accent-violet bg-clip-text text-transparent">
                I&apos;ll Ship The Solution.
              </span>
            </h2>

            {/* Sincere, Ambitious Pitch */}
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              I am actively looking for an ambitious engineering team where I can prove my impact. If you have an open Full-Stack / MERN role, a challenging feature backlog, or need an AI receptionist built — <strong>give me an opportunity or a 1-week trial challenge</strong>, and let my code do the talking.
            </p>
          </div>

          {/* 4 Value Pillars */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {/* Pillar 1 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-brand-300 dark:hover:border-brand-700 transition">
              <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold mb-3 border border-amber-200 dark:border-amber-800">
                <Zap size={18} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Zero Ramp-Up Time
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-normal">
                Day-1 production readiness with React 18, TypeScript, Node.js, and MongoDB. No hand-holding required.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-brand-300 dark:hover:border-brand-700 transition">
              <div className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold mb-3 border border-brand-200 dark:border-brand-800">
                <Target size={18} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Performance Mindset
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-normal">
                Proven wins: cut 35% re-render overhead with Zustand, sub-second API responses, and flicker-free dashboards.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-brand-300 dark:hover:border-brand-700 transition">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-3 border border-emerald-200 dark:border-emerald-800">
                <Sparkles size={18} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                High Ownership &amp; Agency
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-normal">
                Give me an outcome, not micro-tasks. From Figma schemas to real-time WebSockets and cloud deployment, I take complete ownership.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-brand-300 dark:hover:border-brand-700 transition">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold mb-3 border border-blue-200 dark:border-blue-800">
                <Clock size={18} />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Immediate Availability
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-normal">
                0-day notice period. Available to start immediately for Remote worldwide, or relocate to Chandigarh/Mohali/NCR/Bangalore.
              </p>
            </div>
          </div>

          {/* Ajay's Personal Commitment Callout */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-brand-950/40 via-indigo-950/30 to-slate-900/50 border border-brand-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                <ShieldCheck size={16} />
                <span>My Guarantee to Your Engineering Team</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium italic">
                &ldquo;Every impactful engineer was once an opportunity away from creating massive value. Put me to the test with your toughest technical assignment.&rdquo;
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex items-center gap-3 flex-wrap shrink-0">
              <button
                onClick={() =>
                  scrollToContact(
                    "Hi Ajay, we have an opening and would like to give you a coding challenge / trial task!"
                  )
                }
                className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-brand-600 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-brand-400 font-bold text-xs transition shadow-md flex items-center gap-2"
              >
                <span>Give Me A Coding Challenge</span>
                <ArrowRight size={14} />
              </button>

              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition font-bold text-xs flex items-center gap-2"
              >
                <MessageCircle size={15} />
                <span>Quick WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

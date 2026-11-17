import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer({ onNavigateAdmin }: { onNavigateAdmin?: () => void }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 flex items-center justify-center font-bold text-xs">
              AS
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {portfolioData.profile.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                MERN Stack Developer · Chandigarh, India
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <a href="#projects" className="hover:text-brand-600 dark:hover:text-white transition">
              Projects
            </a>
            <a href="#experience" className="hover:text-brand-600 dark:hover:text-white transition">
              Experience
            </a>
            <a href="#skills" className="hover:text-brand-600 dark:hover:text-white transition">
              Skills
            </a>
            <a href="#awards" className="hover:text-brand-600 dark:hover:text-white transition">
              Awards
            </a>
            <a href="#contact" className="hover:text-brand-600 dark:hover:text-white transition">
              Contact
            </a>
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 dark:text-brand-400 hover:underline"
            >
              Resume PDF
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Ajay Sood. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-1">
              Built with React, TypeScript &amp; Tailwind CSS • Vercel Ready
            </p>
            {onNavigateAdmin && (
              <button
                onClick={onNavigateAdmin}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition underline underline-offset-4"
                title="Ajay Admin (/admin)"
              >
                /admin
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

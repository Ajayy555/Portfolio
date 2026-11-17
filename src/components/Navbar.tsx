import { useState, useEffect } from "react";
import { Download, Sparkles, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { portfolioData } from "@/data/portfolio";

export function Navbar({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand identity */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-violet text-white flex items-center justify-center font-bold text-sm shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            AS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 dark:text-white text-sm tracking-tight">
                {portfolioData.profile.name}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              MERN Stack · SaaS Product Engineer
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
          <a href="#projects" className="hover:text-brand-600 dark:hover:text-white transition-colors">
            Featured Projects
          </a>
          <a href="#experience" className="hover:text-brand-600 dark:hover:text-white transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-brand-600 dark:hover:text-white transition-colors">
            Tech Constellation
          </a>
          <a href="#awards" className="hover:text-brand-600 dark:hover:text-white transition-colors">
            Recognition
          </a>
          <a href="#contact" className="hover:text-brand-600 dark:hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <ThemeToggle />

          {/* AI Voice Agent trigger pill */}
          <button
            onClick={onOpenAssistant}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 hover:bg-brand-100 dark:hover:bg-brand-900/60 transition shadow-xs group"
          >
            <Sparkles size={14} className="text-brand-600 dark:text-brand-400 group-hover:rotate-12 transition-transform" />
            <span>AI Voice Agent</span>
          </button>

          {/* Resume link */}
          <a
            href={portfolioData.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 transition shadow-xs"
          >
            <Download size={13} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 px-6 py-6 space-y-4 shadow-xl">
          <nav className="flex flex-col gap-3 font-semibold text-sm text-slate-700 dark:text-slate-200">
            <a href="#projects" onClick={() => setMobileOpen(false)} className="py-1">
              Featured Projects
            </a>
            <a href="#experience" onClick={() => setMobileOpen(false)} className="py-1">
              Work Experience
            </a>
            <a href="#skills" onClick={() => setMobileOpen(false)} className="py-1">
              Skills &amp; Architecture
            </a>
            <a href="#awards" onClick={() => setMobileOpen(false)} className="py-1">
              Awards &amp; Recognition
            </a>
            <a href="#contact" onClick={() => setMobileOpen(false)} className="py-1">
              Get in Touch
            </a>
          </nav>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenAssistant();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800"
            >
              <Sparkles size={15} /> Launch AI Voice Assistant
            </button>
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-950"
            >
              <Download size={15} /> Download Resume PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

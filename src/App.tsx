import { useState, useEffect } from "react";
import { Mic } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Awards } from "./components/Awards";
import { OpportunitySection } from "./components/OpportunitySection";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { VoiceAssistant } from "./components/VoiceAssistant";
import { AdminPage } from "./components/AdminPage";
import { recordPortfolioVisit } from "./utils/visitorTracker";

export function App() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const p = window.location.pathname;
      const h = window.location.hash;
      const s = window.location.search;
      if (p.includes("/admin") || h.includes("#admin") || s.includes("admin")) {
        return "/admin";
      }
    }
    return "/";
  });

  // Record portfolio visit (IP + visit count) when visiting public portfolio
  useEffect(() => {
    if (currentPath !== "/admin") {
      recordPortfolioVisit();
    }
  }, [currentPath]);

  // Listen to browser forward/back buttons and hash changes
  useEffect(() => {
    const handleLocationChange = () => {
      const p = window.location.pathname;
      const h = window.location.hash;
      const s = window.location.search;
      if (p.includes("/admin") || h.includes("#admin") || s.includes("admin")) {
        setCurrentPath("/admin");
      } else {
        setCurrentPath("/");
      }
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    if (path.includes("/admin")) {
      setCurrentPath("/admin");
    } else {
      setCurrentPath("/");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // If user requested /admin, render dedicated full Admin Dashboard Page
  if (currentPath === "/admin") {
    return <AdminPage onBack={() => navigateTo("/")} />;
  }

  // Otherwise render public portfolio
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
      <Navbar onOpenAssistant={() => setIsAssistantOpen(true)} />
      <main>
        <Hero onOpenAssistant={() => setIsAssistantOpen(true)} />
        <Projects />
        <Experience />
        <Skills />
        <Awards />
        <OpportunitySection />
        <Contact />
      </main>
      <Footer onNavigateAdmin={() => navigateTo("/admin")} />

      {/* Floating Bottom AI Voice Assistant Trigger Pill */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="group flex items-center gap-3 px-5 py-3.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all border border-white/20 dark:border-slate-800"
          aria-label="Open AI Voice Assistant"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 relative" />
          </div>
          <Mic size={17} className="text-brand-400 dark:text-brand-600 group-hover:rotate-12 transition-transform" />
          <span className="tracking-tight">Talk to Ajay&apos;s Voice AI</span>
        </button>
      </div>

      {/* Voice Assistant Modal */}
      <VoiceAssistant
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
      />
    </div>
  );
}

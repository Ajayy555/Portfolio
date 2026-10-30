import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  Layers3,
  LockKeyhole,
  MapPin,
  Menu,
  MessageCircle,
  Mail,
  Mic,
  Network,
  Phone,
  Server,
  Sparkles,
  Users,
  X,
  Zap,
  Clock,
  BarChart3,
  Eye,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioPayload, Project, Skill } from "@portfolio/types";
import { AssistantWidget } from "./components/AssistantWidget";
import { createLead, getPortfolio } from "./lib/api";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

const skillIcons: Record<string, typeof Code2> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Security: LockKeyhole,
  Realtime: Network,
  State: Layers3,
  Tools: BriefcaseBusiness,
  Integrations: Zap
};

const achievements = [
  {
    image: "/recog.jpeg",
    title: "Recognition Award",
    subtitle: "Outstanding Contribution — DesignersX Pvt Ltd",
    badge: "🏅 Award"
  },
  {
    image: "/team.jpeg",
    title: "Team Achievement",
    subtitle: "Collaborative Excellence — Engineering Team",
    badge: "🤝 Team"
  },
  {
    image: "/dsx sheild.jpeg",
    title: "DSX Shield Award",
    subtitle: "Shield of Excellence — DesignersX Recognition",
    badge: "🛡️ Shield"
  }
];

/* ─── Root App ─── */
export function App() {
  const [portfolio, setPortfolio] = useState<PortfolioPayload | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const route = window.location.pathname;

  useEffect(() => {
    getPortfolio()
      .then(setPortfolio)
      .catch((error: unknown) => setLoadError(error instanceof Error ? error.message : "Unable to load portfolio."));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrolled = doc.scrollTop;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (route.startsWith("/admin")) return <AdminDashboard />;

  if (route === "/projects") {
    return (
      <Shell scrollProgress={scrollProgress}>
        <ProjectsIndex portfolio={portfolio} />
        <Footer />
      </Shell>
    );
  }

  if (route.startsWith("/projects/")) {
    const slug = route.split("/").filter(Boolean)[1];
    const project = portfolio?.projects.find((item) => item.slug === slug) ?? null;
    return (
      <Shell scrollProgress={scrollProgress}>
        <ProjectDetail project={project} portfolio={portfolio} />
        <Footer />
      </Shell>
    );
  }

  return (
    <Shell scrollProgress={scrollProgress}>
      <Hero portfolio={portfolio} loadError={loadError} />
      <PortfolioSections portfolio={portfolio} />
      <Footer />
    </Shell>
  );
}

/* ─── Shell ─── */
function Shell({ children, scrollProgress }: { children: React.ReactNode; scrollProgress: number }) {
  return (
    <main className="min-h-screen overflow-hidden bg-deep-space text-white relative">
      {/* Ambient orb backgrounds */}
      <div className="ambient-orb-1" />
      <div className="ambient-orb-2" />
      <div className="ambient-orb-3" />

      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-[60] h-[2px] transition-all duration-150"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, #a855f7, #e879f9, #22d3ee)"
        }}
      />

      <section className="relative px-5 py-5 sm:px-8 lg:px-12 z-10">
        <div className="quantum-grid" />
        <Nav />
        {children}
      </section>
      <AssistantWidget />
    </main>
  );
}

/* ─── Nav ─── */
function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="relative z-10 mx-auto max-w-7xl border-b border-white/[0.07] pb-4">
      <div className="flex items-center justify-between">
        <a className="flex items-center gap-3" href="/">
          <div
            className="grid h-9 w-9 place-items-center rounded-lg"
            style={{
              background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(34,211,238,0.1))",
              border: "1px solid rgba(168,85,247,0.35)"
            }}
          >
            <Sparkles size={16} className="text-violet" />
          </div>
          <div>
            <p
              className="font-display text-sm font-bold uppercase tracking-[0.22em]"
              style={{ background: "linear-gradient(90deg,#e879f9,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              Ajay
            </p>
            <p className="text-[11px] text-white/40">MERN-Stack · AI Web App Developer</p>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 sm:flex">
          <a className="text-sm text-white/50 transition hover:text-violet" href="/projects">Projects</a>
          <a className="text-sm text-white/50 transition hover:text-violet" href="/#experience">Experience</a>
          <a className="text-sm text-white/50 transition hover:text-violet" href="/#stack">Stack</a>
          <a className="text-sm text-white/50 transition hover:text-violet" href="/#achievements">Recognition</a>
          <a
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-white/55 transition hover:border-violet/50 hover:text-violet"
            href="/Ajay_Resume_2026_v1.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={13} />
            Resume
          </a>
          <a
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-emerald transition"
            style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)" }}
            href="mailto:ajaysood.dev235@gmail.com"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
            Available
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="grid h-9 w-9 place-items-center rounded-lg border border-white/12 text-white/55 transition hover:text-violet sm:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden sm:hidden"
          >
            <div className="flex flex-col gap-3 pt-4">
              <a className="text-sm text-white/50 transition hover:text-violet" href="/projects" onClick={() => setMobileOpen(false)}>Projects</a>
              <a className="text-sm text-white/50 transition hover:text-violet" href="/#experience" onClick={() => setMobileOpen(false)}>Experience</a>
              <a className="text-sm text-white/50 transition hover:text-violet" href="/#stack" onClick={() => setMobileOpen(false)}>Stack</a>
              <a className="text-sm text-white/50 transition hover:text-violet" href="/#achievements" onClick={() => setMobileOpen(false)}>Recognition</a>
              <a className="inline-flex items-center gap-1.5 text-sm text-white/50 transition hover:text-violet" href="/Ajay_Resume_2026_v1.pdf" target="_blank" rel="noopener noreferrer">
                <Download size={13} /> Resume PDF
              </a>
              <a className="inline-flex items-center gap-1.5 text-sm text-emerald" href="mailto:ajaysood.dev235@gmail.com">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" /> Available for hire
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ─── Hero Section ─── */
function Hero({ portfolio, loadError }: { portfolio: PortfolioPayload | null; loadError: string | null }) {
  const profile = portfolio?.profile;
  const featuredProjects = portfolio?.projects.filter((p) => p.featured).slice(0, 3) ?? [];

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-16 lg:py-28">
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_380px]">
        {/* Left — text content */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/45">
              <MapPin size={11} />
              Chandigarh, India
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/20 bg-violet/[0.06] px-3 py-1 text-xs text-violet/80">
              <Mic size={11} />
              AI-assisted portfolio
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: "linear-gradient(135deg,rgba(34,211,153,0.15),rgba(34,211,238,0.1))", border: "1px solid rgba(34,211,153,0.35)", color: "#34d399" }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
              Immediate Joiner
            </span>
          </div>

          <h1 className="hero-gradient-text font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile?.display_name ?? "Ajay"}
          </h1>

          <p className="mt-4 text-lg font-medium sm:text-xl" style={{ color: "#c084fc" }}>
            <TypeWriter text="MERN-Stack Developer · AI-Integrated Web Apps" speed={42} />
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-white/52">
            {profile?.bio ?? "MERN Stack Developer with 1.5+ years shipping production SaaS — AI receptionist platforms, multi-portal dashboards, and real-time React/Node.js systems."}
          </p>

          {loadError ? <p className="mt-3 text-sm text-rose">{loadError}</p> : null}

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 hover:shadow-[0_0_40px_rgba(168,85,247,0.5)]"
              style={{ background: "linear-gradient(135deg,#a855f7,#e879f9)" }}
              href="/projects"
            >
              <BriefcaseBusiness size={16} />
              View Projects
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-emerald transition hover:opacity-90"
              style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)" }}
              href="https://wa.me/918054226467"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 px-6 py-3 text-sm font-bold text-white/70 transition hover:border-violet/45 hover:text-violet"
              href="https://linkedin.com/in/ajay-sood-7b4637308"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right — profile photo + stats */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.18, duration: 0.7 }}
          className="flex flex-col gap-4"
        >
          <div className="relative mx-auto w-56 lg:mx-0">
            <div className="profile-photo-ring">
              <img
                src="/profile.png"
                alt="Ajay — MERN-Stack Developer"
                className="h-full w-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            </div>
            <div
              className="absolute -bottom-2 -right-2 rounded-lg px-2.5 py-1 text-[10px] font-bold"
              style={{ background: "linear-gradient(135deg,#34d399,#22d3ee)", color: "#030014" }}
            >
              Open to Work
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {[
              { v: "Rexpt", l: "AI SaaS Platform" },
              { v: "5+", l: "API Integrations" },
              { v: "RBAC", l: "Multi-role Auth" },
              { v: "3", l: "Live Portals Shipped" }
            ].map((stat, i) => (
              <motion.div
                key={stat.l}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 + i * 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 text-center backdrop-blur-sm transition-all hover:border-violet/30 hover:bg-violet/[0.05]"
              >
                <p className="font-display text-lg font-bold" style={{ color: "#c084fc" }}>{stat.v}</p>
                <p className="mt-0.5 text-[10px] text-white/38">{stat.l}</p>
              </motion.div>
            ))}
          </div>

          {featuredProjects.length > 0 && (
            <div className="space-y-1.5">
              {featuredProjects.slice(0, 2).map((p) => (
                <a
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 text-xs transition hover:border-violet/30 hover:bg-violet/[0.04]"
                >
                  <span className="text-white/60 group-hover:text-white">{p.title}</span>
                  <ArrowUpRight size={13} className="text-white/25 transition group-hover:text-violet" />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Typewriter Effect ─── */
function TypeWriter({ text, speed = 50 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return <>{displayed}<span className="animate-pulse text-fuchsia">|</span></>;
}

/* ─── Skeleton Loader ─── */
function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-white/[0.05] ${className}`} />;
}

function ProjectSkeleton() {
  return (
    <div className="space-y-6 py-12">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-12 w-3/4" />
      <Skeleton className="h-5 w-full max-w-2xl" />
      <Skeleton className="h-5 w-5/6 max-w-2xl" />
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="mt-8 h-40" />
    </div>
  );
}

/* ─── Portfolio Sections ─── */
function PortfolioSections({ portfolio }: { portfolio: PortfolioPayload | null }) {
  return (
    <div className="relative z-10 mx-auto max-w-7xl space-y-28 pb-28">
      <Projects projects={portfolio?.projects ?? []} />
      <Experience experiences={portfolio?.experiences ?? []} />
      <Skills skills={portfolio?.skills ?? []} />
      <Services services={portfolio?.services ?? []} />
      <AchievementGallery />
      <ContactSection email={portfolio?.profile?.email ?? "ajaysood.dev235@gmail.com"} />
    </div>
  );
}

/* ─── Gradient Section Heading ─── */
function SectionHeading({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-10"
    >
      <p
        className="text-xs font-bold uppercase tracking-[0.3em]"
        style={{ background: "linear-gradient(90deg,#e879f9,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
      >
        {kicker}
      </p>
      <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {copy ? <p className="mt-3 max-w-2xl text-sm leading-6 text-white/45">{copy}</p> : null}
    </motion.div>
  );
}

/* ─── Projects Section ─── */
function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="work">
      <SectionHeading kicker="Case studies" title="Production work with real engineering detail" />
      <div className="space-y-4">
        {projects.filter(p => p.featured).map((project, index) => (
          <ProjectBand key={project.id} project={project} index={index} />
        ))}
      </div>
      <a
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/55 transition hover:border-violet/40 hover:text-violet"
        href="/projects"
      >
        All projects
        <ArrowUpRight size={14} />
      </a>
    </section>
  );
}

function ProjectBand({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      id={project.slug}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="project-card group grid gap-4 rounded-2xl border border-white/[0.07] p-5 transition-all lg:grid-cols-[1fr_220px]"
    >
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full border border-violet/20 bg-violet/[0.08] px-2.5 py-0.5 text-xs text-violet/90">
            {project.subtitle}
          </span>
        </div>
        <a href={`/projects/${project.slug}`} className="block text-xl font-bold transition hover:text-violet">
          {project.title}
        </a>
        <p className="mt-2 text-sm leading-6 text-white/52">{project.summary}</p>
        {(project.problem || project.impact) && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.problem && (
              <div className="rounded-lg border-l-2 border-violet/35 bg-violet/[0.04] pl-3 pr-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-white/30">Problem</p>
                <p className="mt-1 text-xs leading-5 text-white/50">{project.problem}</p>
              </div>
            )}
            {project.impact && (
              <div className="rounded-lg border-l-2 border-cyan/35 bg-cyan/[0.04] pl-3 pr-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-white/30">Impact</p>
                <p className="mt-1 text-xs leading-5 text-white/50">{project.impact}</p>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 backdrop-blur-sm">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-white/30">Role</p>
          <p className="mt-1 text-sm font-semibold text-white/80">{project.role}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech_stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[10px] text-white/48"
            >
              {tech}
            </span>
          ))}
        </div>
        <a href={`/projects/${project.slug}`} className="mt-auto inline-flex items-center gap-1 text-xs text-white/38 transition hover:text-violet">
          Full case study <ArrowUpRight size={12} />
        </a>
      </div>
    </motion.article>
  );
}

/* ─── Experience ─── */
function Experience({ experiences }: { experiences: PortfolioPayload["experiences"] }) {
  return (
    <section id="experience">
      <SectionHeading kicker="Experience" title="Where I've built production systems" />
      <div className="relative space-y-6 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-violet/40 before:via-fuchsia/20 before:to-transparent">
        {experiences.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="relative grid gap-4 pl-8 sm:grid-cols-[140px_1fr]"
          >
            <span className="absolute left-[9px] top-2 h-2.5 w-2.5 rounded-sm border border-violet/60 bg-midnight" style={{ boxShadow: "0 0 8px rgba(168,85,247,0.4)" }} />
            <p className="text-xs text-white/35 sm:text-right">
              {exp.start_date?.slice(0, 7)} –{" "}
              {exp.is_current ? <span className="text-emerald font-semibold">Present</span> : exp.end_date?.slice(0, 7)}
            </p>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs font-semibold text-violet/90">{exp.company}</p>
              <h3 className="mt-1 text-lg font-bold text-white">{exp.role}</h3>
              <p className="mt-2 text-sm leading-6 text-white/52">{exp.summary}</p>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-5 text-white/42">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-violet/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ─── Skills ─── */
function Skills({ skills }: { skills: Skill[] }) {
  const grouped = useMemo(
    () =>
      skills.reduce<Record<string, Skill[]>>(
        (acc, skill) => ({ ...acc, [skill.category]: [...(acc[skill.category] ?? []), skill] }),
        {}
      ),
    [skills]
  );

  return (
    <section id="stack">
      <SectionHeading kicker="Stack" title="Technologies I work with" copy="All used in real production projects — no tutorial-level experience." />
      <div className="space-y-5">
        {Object.entries(grouped).map(([category, categorySkills], index) => {
          const Icon = skillIcons[category] ?? BriefcaseBusiness;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="grid items-start gap-4 sm:grid-cols-[110px_1fr]"
            >
              <div className="flex items-center gap-2 pt-1">
                <Icon size={14} className="text-violet/70" />
                <p className="text-xs font-semibold text-white/42">{category}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {categorySkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/65 backdrop-blur-sm transition hover:border-violet/35 hover:text-violet hover:bg-violet/[0.06]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Services ─── */
function Services({ services }: { services: PortfolioPayload["services"] }) {
  return (
    <section>
      <SectionHeading kicker="Services" title="What I can build for your team" />
      <div className="grid gap-4 sm:grid-cols-2">
        {services.filter(s => s.featured).map((service, i) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="glass-card gradient-border-top rounded-2xl p-5"
          >
            <h3 className="font-display text-base font-bold text-white">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/50">{service.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-violet/20 bg-violet/[0.08] px-2.5 py-1 text-[11px] text-violet/85"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ─── Achievement Gallery (Carousel) ─── */
function AchievementGallery() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % achievements.length);
    }, 4000);
  };

  useEffect(() => {
    if (!isHovered) startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isHovered]);

  const go = (dir: "prev" | "next") => {
    setCurrent(prev => dir === "next" ? (prev + 1) % achievements.length : (prev - 1 + achievements.length) % achievements.length);
    startTimer();
  };

  return (
    <section id="achievements">
      <SectionHeading
        kicker="Recognition"
        title="Awards & Recognition from DesignersX"
        copy="Proud moments from my journey — team achievements, shields, and recognition from DesignersX Pvt Ltd."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Main carousel */}
        <div
          className="achievement-carousel"
          style={{ height: "380px" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img
                src={achievements[current]!.image}
                alt={achievements[current]!.title}
                className="achievement-slide"
                style={{ objectFit: "contain", objectPosition: "center", background: "#0d0825" }}
              />
              <div className="achievement-overlay">
                <span
                  className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                  style={{ background: "linear-gradient(135deg,#a855f7,#e879f9)" }}
                >
                  {achievements[current]!.badge}
                </span>
                <h3 className="font-display text-xl font-bold text-white">{achievements[current]!.title}</h3>
                <p className="mt-1 text-sm text-white/65">{achievements[current]!.subtitle}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/40 text-white/70 backdrop-blur-sm transition hover:border-violet/50 hover:bg-violet/20 hover:text-white z-10"
            onClick={() => go("prev")}
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/40 text-white/70 backdrop-blur-sm transition hover:border-violet/50 hover:bg-violet/20 hover:text-white z-10"
            onClick={() => go("next")}
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-2 z-10">
            {achievements.map((_, i) => (
              <button
                key={i}
                className={`achievement-dot ${i === current ? "achievement-dot-active" : ""}`}
                onClick={() => { setCurrent(i); startTimer(); }}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnails sidebar */}
        <div className="flex flex-col gap-3">
          {achievements.map((achievement, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => { setCurrent(i); startTimer(); }}
              className="group flex items-center gap-4 rounded-2xl border p-3.5 text-left transition-all"
              style={{
                borderColor: i === current ? "rgba(168,85,247,0.5)" : "rgba(255,255,255,0.07)",
                background: i === current ? "rgba(168,85,247,0.08)" : "rgba(255,255,255,0.02)",
                boxShadow: i === current ? "0 0 20px rgba(168,85,247,0.12)" : "none"
              }}
            >
              <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-white/10" style={{ background: "#0d0825" }}>
                <img src={achievement.image} alt={achievement.title} className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-semibold transition ${i === current ? "text-violet" : "text-white/70 group-hover:text-white"}`}>
                  {achievement.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-white/38">{achievement.subtitle}</p>
              </div>
              {i === current && (
                <Award size={16} className="ml-auto flex-shrink-0 text-violet/70" />
              )}
            </motion.button>
          ))}

          {/* Award context card */}
          <div
            className="mt-2 rounded-2xl p-4"
            style={{ background: "linear-gradient(135deg,rgba(168,85,247,0.08),rgba(34,211,238,0.05))", border: "1px solid rgba(168,85,247,0.15)" }}
          >
            <p className="text-[10px] uppercase tracking-widest text-white/30 mb-2">About</p>
            <p className="text-xs leading-5 text-white/55">
              These recognitions were awarded during my tenure at <span className="text-violet font-semibold">DesignersX Pvt Ltd, Mohali</span> — celebrating team performance, individual contributions, and project milestones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Section ─── */
function ContactSection({ email }: { email: string }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", need_summary: "" });
  const [phone, setPhone] = useState<string | undefined>("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPhoneError("");
    if (phone && !isValidPhoneNumber(phone)) {
      setPhoneError("Please enter a valid phone number.");
      return;
    }
    setStatus("sending");
    try {
      await createLead({
        name: form.name,
        email: form.email,
        phone: phone ?? undefined,
        company: form.company,
        need_summary: form.need_summary,
        source: "portfolio_contact"
      });
      setStatus("success");
      setForm({ name: "", email: "", company: "", need_summary: "" });
      setPhone("");
    } catch {
      setStatus("error");
    }
  }

  const inputClass = "w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-violet/50 focus:bg-violet/[0.04] transition-all backdrop-blur-sm";

  return (
    <section id="contact">
      <SectionHeading kicker="Contact" title="Let's work together" copy="Available for full-time roles, contracts, and freelance projects." />
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Direct Channels */}
        <div className="glass-card gradient-border-top relative overflow-hidden rounded-2xl p-6 lg:p-8">
          <div className="quantum-grid opacity-20" />
          <div className="relative z-10">
            <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-white">
              <Sparkles size={16} className="animate-pulse text-fuchsia" />
              Direct Channels
            </h3>
            <p className="mb-6 text-xs text-white/38">Reach out directly. Responses within a few hours.</p>
            <div className="space-y-2.5">
              {[
                { href: `mailto:${email}`, icon: Mail, label: "Email", value: email, accent: "rgba(34,211,238,0.7)" },
                { href: "https://wa.me/918054226467", icon: MessageCircle, label: "WhatsApp", value: "+91-8054226467", accent: "rgba(52,211,153,0.7)" },
                { href: "tel:+916239043696", icon: Phone, label: "Phone", value: "+91-6239043696", accent: "rgba(168,85,247,0.7)" },
                { href: "https://linkedin.com/in/ajay-sood-7b4637308", icon: ExternalLink, label: "LinkedIn", value: "ajay-sood", accent: "rgba(232,121,249,0.7)" }
              ].map(({ href, icon: Icon, label, value, accent }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-white/[0.05] bg-white/[0.01] px-4 py-3 transition-all hover:border-white/15 hover:bg-white/[0.04]"
                >
                  <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg" style={{ background: `${accent.replace("0.7","0.12")}`, border: `1px solid ${accent.replace("0.7","0.3")}` }}>
                    <Icon size={15} style={{ color: accent.replace("rgba(","").split(",").slice(0,3).join(",") + ")" }} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/28">{label}</p>
                    <p className="mt-0.5 text-sm font-medium text-white/75">{value}</p>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto text-white/18 transition group-hover:text-violet" />
                </a>
              ))}
            </div>
          </div>
          <div className="relative z-10 mt-6">
            <a
              href="/Ajay_Resume_2026_v1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg,rgba(168,85,247,0.2),rgba(34,211,238,0.15))", border: "1px solid rgba(168,85,247,0.3)" }}
            >
              <Download size={15} />
              Download Resume PDF
            </a>
          </div>
        </div>

        {/* Lead form */}
        <form
          className="glass-card gradient-border-top flex flex-col justify-between rounded-2xl p-6 lg:p-8"
          onSubmit={submit}
        >
          <div>
            <p className="mb-5 font-display text-sm font-bold text-white/55">Drop a message:</p>
            <div className="space-y-3">
              <input className={inputClass} placeholder="Your name *" required value={form.name} onChange={(e) => setForm(c => ({ ...c, name: e.target.value }))} />
              <input className={inputClass} placeholder="Email address *" type="email" required value={form.email} onChange={(e) => setForm(c => ({ ...c, email: e.target.value }))} />
              <div className="w-full">
                <PhoneInput
                  international
                  defaultCountry="IN"
                  value={phone}
                  onChange={setPhone}
                  className="phone-input-custom w-full"
                  placeholder="Phone number (optional)"
                />
                {phoneError && <p className="mt-1 text-xs text-rose">{phoneError}</p>}
              </div>
              <input className={inputClass} placeholder="Company / role (optional)" value={form.company} onChange={(e) => setForm(c => ({ ...c, company: e.target.value }))} />
              <textarea
                className={`min-h-28 resize-none ${inputClass}`}
                placeholder="What do you need? *"
                required
                value={form.need_summary}
                onChange={(e) => setForm(c => ({ ...c, need_summary: e.target.value }))}
              />
            </div>
          </div>
          <button
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-50"
            style={{ background: "linear-gradient(135deg,#a855f7,#e879f9)" }}
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending...</> : "Send message"}
          </button>
          {status === "success" && <p className="mt-2 text-xs text-emerald">✓ Message sent! Ajay will reply shortly.</p>}
          {status === "error" && <p className="mt-2 text-xs text-rose">Could not send. Email directly instead.</p>}
        </form>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-7xl border-t border-white/[0.06] py-12">
      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-violet" />
            <p className="font-display text-sm font-bold text-white/80">Ajay</p>
          </div>
          <p className="mt-2 text-xs leading-5 text-white/38">
            MERN-Stack Developer building AI-integrated web applications. Open to new opportunities.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/25">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2">
            <a href="/projects" className="text-xs text-white/45 transition hover:text-violet">Projects</a>
            <a href="/#experience" className="text-xs text-white/45 transition hover:text-violet">Experience</a>
            <a href="/#stack" className="text-xs text-white/45 transition hover:text-violet">Tech Stack</a>
            <a href="/#achievements" className="text-xs text-white/45 transition hover:text-violet">Recognition</a>
            <a href="/#contact" className="text-xs text-white/45 transition hover:text-violet">Contact</a>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/25">Connect</p>
          <div className="mt-3 flex flex-col gap-2">
            <a href="mailto:ajaysood.dev235@gmail.com" className="text-xs text-white/45 transition hover:text-violet">ajaysood.dev235@gmail.com</a>
            <a href="https://wa.me/918054226467" className="text-xs text-white/45 transition hover:text-violet">WhatsApp</a>
            <a href="https://linkedin.com/in/ajay-sood-7b4637308" target="_blank" rel="noopener noreferrer" className="text-xs text-white/45 transition hover:text-violet">LinkedIn</a>
            <a href="https://github.com/Ajayy555" target="_blank" rel="noopener noreferrer" className="text-xs text-white/45 transition hover:text-violet">GitHub</a>
          </div>
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-white/[0.04] pt-6">
        <p className="text-[11px] text-white/22">© {new Date().getFullYear()} Ajay. All rights reserved.</p>
        <p className="text-[11px] text-white/22">Built with React, Node.js & AI ✨</p>
      </div>
    </footer>
  );
}

/* ─── Projects Index Page ─── */
function ProjectsIndex({ portfolio }: { portfolio: PortfolioPayload | null }) {
  return (
    <div className="relative z-10 mx-auto max-w-7xl py-12">
      <a href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-white/40 transition hover:text-violet">
        <ArrowLeft size={14} />
        Back home
      </a>
      <SectionHeading kicker="Projects" title="All production case studies" copy="Built from resume — problem, solution, role, stack, and impact." />
      {!portfolio ? (
        <div className="space-y-4">
          {[0, 1, 2].map(i => <Skeleton key={i} className="h-32" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {portfolio.projects.map((project, index) => (
            <ProjectBand key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Project Detail Page ─── */
function ProjectDetail({ project, portfolio }: { project: Project | null; portfolio: PortfolioPayload | null }) {
  if (!portfolio) {
    return (
      <div className="relative z-10 mx-auto max-w-7xl py-12">
        <a href="/projects" className="mb-8 inline-flex items-center gap-2 text-xs text-white/40 transition hover:text-violet">
          <ArrowLeft size={14} /> Back to projects
        </a>
        <ProjectSkeleton />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="relative z-10 mx-auto max-w-4xl py-20">
        <a href="/projects" className="inline-flex items-center gap-2 text-xs text-white/40 transition hover:text-violet">
          <ArrowLeft size={14} /> Back to projects
        </a>
        <h1 className="mt-8 font-display text-4xl font-bold">Project not found</h1>
        <p className="mt-4 text-sm text-white/42">This project slug was not found in the portfolio.</p>
        <a href="/projects" className="mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white transition hover:opacity-90"
          style={{ background: "linear-gradient(135deg,#a855f7,#e879f9)" }}>
          View all projects
        </a>
      </div>
    );
  }

  const related = portfolio.projects.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-12">
      <a href="/projects" className="mb-8 inline-flex items-center gap-2 text-xs text-white/40 transition hover:text-violet">
        <ArrowLeft size={14} /> Back to projects
      </a>
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <article>
          <p className="text-xs uppercase tracking-widest text-violet/85">Case study</p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/55">{project.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["Problem", project.problem, "#a855f7"], ["Solution", project.solution, "#22d3ee"], ["Impact", project.impact, "#e879f9"]].map(([label, val, color]) =>
              val ? (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-2xl p-4"
                  style={{ borderTop: `2px solid ${color}40` }}
                >
                  <p className="text-[10px] uppercase tracking-wider" style={{ color: `${color}90` }}>{label}</p>
                  <p className="mt-2 text-xs leading-5 text-white/52">{val}</p>
                </motion.div>
              ) : null
            )}
          </div>
          <section className="mt-8 glass-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold">Engineering narrative</h2>
            <p className="mt-3 text-sm leading-7 text-white/52">
              Ajay's work focused on production delivery: AI-integrated web apps, clean admin workflows, reliable REST API boundaries,
              role-aware behavior, data consistency, and responsive React interfaces — connecting third-party AI services, telephony APIs,
              and Google integrations with frontend UI in a live business environment.
            </p>
          </section>
        </article>
        <aside className="space-y-4">
          <div className="glass-card rounded-2xl p-5">
            <p className="text-[10px] uppercase tracking-wider text-white/28">Role</p>
            <p className="mt-2 text-sm font-bold text-white">{project.role}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech_stack.map((tech) => (
                <span key={tech} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[10px] text-white/42">{tech}</span>
              ))}
            </div>
          </div>
          {related.length > 0 && (
            <div className="glass-card rounded-2xl p-4">
              <p className="text-[10px] uppercase tracking-wider text-white/28">Related work</p>
              <div className="mt-3 space-y-2">
                {related.map((item) => (
                  <a
                    key={item.id}
                    href={`/projects/${item.slug}`}
                    className="block rounded-xl border border-white/[0.07] p-2.5 text-xs text-white/52 transition hover:border-violet/30 hover:text-violet"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </motion.div>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════
   ADMIN DASHBOARD
   ═══════════════════════════════════════════════════════════════ */

type AdminTab = "dashboard" | "leads" | "conversations";

interface Lead {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  need_summary?: string;
  source?: string;
  status?: string;
  created_at?: string;
}

interface Session {
  id: string;
  visitor_id?: string;
  status?: string;
  title?: string;
  started_at?: string;
  last_message_at?: string;
}

interface Message {
  id: string;
  session_id: string;
  role: string;
  content: string;
  metadata?: Record<string, unknown>;
  created_at?: string;
}

interface Visitor {
  id: string;
  anonymous_id: string;
  first_seen_at?: string;
  last_seen_at?: string;
  traits?: Record<string, unknown>;
}

function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState(sessionStorage.getItem("adminPass") || "");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!password) { setLoading(false); return; }
    const headers = { "x-admin-password": password };
    setLoading(true);
    Promise.all([
      fetch(`${API_URL}/api/leads`, { headers }).then(r => { if (r.status === 401) throw new Error("unauthorized"); return r.json(); }).then(d => setLeads(d.data ?? [])),
      fetch(`${API_URL}/api/admin/sessions`, { headers }).then(r => { if (r.status === 401) throw new Error("unauthorized"); return r.json(); }).then(d => setSessions(d.data ?? [])),
      fetch(`${API_URL}/api/admin/visitors`, { headers }).then(r => { if (r.status === 401) throw new Error("unauthorized"); return r.json(); }).then(d => setVisitors(d.data ?? []))
    ])
      .then(() => { setIsAuthenticated(true); sessionStorage.setItem("adminPass", password); })
      .catch((err) => {
        if (err.message === "unauthorized") { setIsAuthenticated(false); setAuthError("Incorrect password"); sessionStorage.removeItem("adminPass"); }
      })
      .finally(() => setLoading(false));
  }, [password]);

  if (!isAuthenticated && !loading) {
    return (
      <main className="min-h-screen bg-deep-space text-white flex flex-col items-center justify-center p-6">
        <div className="ambient-orb-1" /><div className="ambient-orb-2" />
        <div className="quantum-grid opacity-15" />
        <div className="relative z-10 w-full max-w-sm">
          <div className="glass-card rounded-2xl p-8 text-center">
            <div className="grid h-12 w-12 mx-auto place-items-center rounded-xl mb-4"
              style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)" }}>
              <LockKeyhole size={24} className="text-violet" />
            </div>
            <h2 className="font-display text-xl font-bold mb-2">Private CMS</h2>
            <p className="text-xs text-white/38 mb-6">Enter admin password to access the control room.</p>
            <form onSubmit={(e) => { e.preventDefault(); const input = (e.currentTarget.elements.namedItem("pass") as HTMLInputElement).value; setPassword(input); }} className="flex flex-col gap-3">
              <input name="pass" type="password" placeholder="Admin Password"
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white outline-none focus:border-violet/50" />
              {authError && <p className="text-xs text-rose text-left">{authError}</p>}
              <button type="submit" className="w-full rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#a855f7,#e879f9)" }}>Unlock</button>
            </form>
            <a href="/" className="inline-flex items-center gap-2 text-xs text-white/38 hover:text-violet transition mt-6">
              <ArrowLeft size={12} /> Back to portfolio
            </a>
          </div>
        </div>
      </main>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "leads", label: "Leads", icon: Users },
    { id: "conversations", label: "Conversations", icon: MessageSquare }
  ];

  return (
    <main className="min-h-screen bg-deep-space text-white">
      <div className="grid min-h-screen lg:grid-cols-[220px_1fr]">
        <aside className="border-r border-white/[0.06] bg-ink p-5 flex flex-col h-full">
          <div>
            <a className="flex items-center gap-2.5" href="/">
              <div className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)" }}>
                <Sparkles size={16} className="text-violet" />
              </div>
              <div>
                <p className="font-display text-sm font-bold">Control Room</p>
                <p className="text-[10px] text-white/35">Private CMS</p>
              </div>
            </a>
            <nav className="mt-8 space-y-1">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs transition ${tab === id ? "border-violet/35 bg-violet/10 text-violet" : "border-white/[0.07] text-white/48 hover:border-violet/20 hover:text-violet"}`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
          <div className="mt-auto pt-6 border-t border-white/[0.06]">
            <button
              onClick={() => { sessionStorage.removeItem("adminPass"); setPassword(""); setIsAuthenticated(false); }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-white/38 hover:text-rose transition"
            >
              <LockKeyhole size={14} /> Lock session
            </button>
            <a href="/" className="mt-2 flex w-full items-center gap-2.5 px-3 py-2 text-xs text-white/38 hover:text-violet transition">
              <ArrowLeft size={14} /> Exit to portfolio
            </a>
          </div>
        </aside>
        <section className="p-6 lg:p-10 h-screen overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-full gap-2 text-white/45">
              <Loader2 size={18} className="animate-spin" /> Loading admin data...
            </div>
          ) : (
            <>
              {tab === "dashboard" && <AdminOverview leads={leads} sessions={sessions} visitors={visitors} />}
              {tab === "leads" && <AdminLeads leads={leads} />}
              {tab === "conversations" && <AdminConversations sessions={sessions} visitors={visitors} password={password} />}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function AdminOverview({ leads, sessions, visitors }: { leads: Lead[]; sessions: Session[]; visitors: Visitor[] }) {
  const today = new Date().toISOString().slice(0, 10);
  const todayLeads = leads.filter(l => l.created_at?.startsWith(today)).length;
  const todaySessions = sessions.filter(s => s.started_at?.startsWith(today)).length;

  const stats = [
    { label: "Total Leads", value: String(leads.length), icon: Users, accent: "#22d3ee" },
    { label: "Today's Leads", value: String(todayLeads), icon: Zap, accent: "#34d399" },
    { label: "Conversations", value: String(sessions.length), icon: MessageSquare, accent: "#a855f7" },
    { label: "Today's Chats", value: String(todaySessions), icon: Clock, accent: "#f59e0b" },
    { label: "Unique Visitors", value: String(visitors.length), icon: Eye, accent: "#e879f9" }
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-violet">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-sm text-white/45">Overview of your portfolio's activity.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map(({ label, value, icon: Icon, accent }) => (
          <div key={label} className="glass-card rounded-2xl p-4">
            <div className="flex items-center gap-2">
              <Icon size={14} style={{ color: accent }} />
              <p className="text-xs text-white/38">{label}</p>
            </div>
            <p className="mt-2 font-display text-2xl font-bold" style={{ color: accent }}>{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <h2 className="font-display text-lg font-bold">Recent Leads</h2>
        <div className="mt-4 space-y-2">
          {leads.slice(0, 5).map(lead => (
            <div key={lead.id} className="glass-card flex items-center justify-between rounded-xl px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white/80">{lead.name ?? "Anonymous"}</p>
                <p className="text-xs text-white/38">{lead.email} {lead.phone ? `· ${lead.phone}` : ""}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${lead.status === "new" ? "border-violet/30 text-violet" : lead.status === "contacted" ? "border-emerald/30 text-emerald" : "border-white/15 text-white/38"}`}>
                  {lead.status ?? "new"}
                </span>
                <p className="mt-1 text-[10px] text-white/28">{lead.created_at ? new Date(lead.created_at).toLocaleDateString() : "—"}</p>
              </div>
            </div>
          ))}
          {leads.length === 0 && <p className="text-sm text-white/38">No leads yet. Share your portfolio to start receiving leads.</p>}
        </div>
      </div>
    </div>
  );
}

function AdminLeads({ leads }: { leads: Lead[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-violet">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-bold">Leads</h1>
      <p className="mt-2 text-sm text-white/45">{leads.length} lead{leads.length !== 1 ? "s" : ""} captured.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="border-b border-white/[0.08]">
              {["Name", "Email", "Phone", "Company", "Message", "Status", "Date"].map(h => (
                <th key={h} className="pb-3 text-xs font-bold uppercase tracking-wider text-white/28">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id} className="border-b border-white/[0.04] transition hover:bg-white/[0.02]">
                <td className="py-3 text-sm text-white/75">{lead.name ?? "—"}</td>
                <td className="py-3 text-sm text-violet/80">{lead.email ?? "—"}</td>
                <td className="py-3 text-sm text-white/55">{lead.phone ?? "—"}</td>
                <td className="py-3 text-sm text-white/55">{lead.company ?? "—"}</td>
                <td className="max-w-[200px] truncate py-3 text-xs text-white/42">{lead.need_summary ?? "—"}</td>
                <td className="py-3">
                  <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${lead.status === "new" ? "border-violet/30 text-violet" : lead.status === "contacted" ? "border-emerald/30 text-emerald" : "border-white/15 text-white/35"}`}>
                    {lead.status ?? "new"}
                  </span>
                </td>
                <td className="py-3 text-xs text-white/28">{lead.created_at ? new Date(lead.created_at).toLocaleDateString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && <p className="py-8 text-center text-sm text-white/38">No leads yet.</p>}
      </div>
    </div>
  );
}

function AdminConversations({ sessions, visitors, password }: { sessions: Session[]; visitors: Visitor[]; password: string }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [loadingMsgs, setLoadingMsgs] = useState<string | null>(null);

  const visitorMap = useMemo(() => {
    const map: Record<string, Visitor> = {};
    visitors.forEach(v => { map[v.id] = v; });
    return map;
  }, [visitors]);

  async function toggleSession(sessionId: string) {
    if (expandedId === sessionId) { setExpandedId(null); return; }
    setExpandedId(sessionId);
    if (!messages[sessionId]) {
      setLoadingMsgs(sessionId);
      try {
        const res = await fetch(`${API_URL}/api/admin/sessions/${sessionId}/messages`, { headers: { "x-admin-password": password } });
        const data = await res.json();
        setMessages(prev => ({ ...prev, [sessionId]: data.data ?? [] }));
      } catch {
        setMessages(prev => ({ ...prev, [sessionId]: [] }));
      }
      setLoadingMsgs(null);
    }
  }

  const groupedByIp = useMemo(() => {
    const groups: Record<string, { ip: string; sessions: Session[]; visitor: Visitor | null }> = {};
    sessions.forEach(session => {
      const visitor = (session.visitor_id ? visitorMap[session.visitor_id] : null) || null;
      const ip = (visitor?.traits as Record<string, unknown>)?.ip as string || "Unknown IP";
      if (!groups[ip]) { groups[ip] = { ip, sessions: [], visitor }; }
      const g = groups[ip];
      if (g) { g.sessions.push(session); }
    });
    return Object.values(groups).sort((a, b) => {
      const aTime = Math.max(...a.sessions.map(s => s.last_message_at ? new Date(s.last_message_at).getTime() : 0));
      const bTime = Math.max(...b.sessions.map(s => s.last_message_at ? new Date(s.last_message_at).getTime() : 0));
      return bTime - aTime;
    });
  }, [sessions, visitorMap]);

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-violet">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-bold">Conversations</h1>
      <p className="mt-2 text-sm text-white/45">{sessions.length} conversation{sessions.length !== 1 ? "s" : ""} grouped by IP.</p>
      <div className="mt-6 space-y-4">
        {groupedByIp.map(group => (
          <div key={group.ip} className="glass-card rounded-2xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/[0.06] pb-4 mb-4 gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-violet">💻 Client IP: {group.ip}</h3>
                {group.visitor && (
                  <p className="mt-1 text-[11px] text-white/32">
                    {String((group.visitor.traits as Record<string, unknown>)?.browser || "Browser")} on {String((group.visitor.traits as Record<string, unknown>)?.os || "OS")} · {String((group.visitor.traits as Record<string, unknown>)?.timezone || "Timezone")}
                  </p>
                )}
              </div>
              <span className="inline-block rounded-lg border border-white/[0.08] px-2 py-0.5 text-[10px] text-white/38">
                {group.sessions.length} Session{group.sessions.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="space-y-2">
              {group.sessions.map(session => {
                const isExpanded = expandedId === session.id;
                const sessionMessages = messages[session.id] ?? [];
                return (
                  <div key={session.id} className="rounded-xl border border-white/[0.05] bg-white/[0.01] transition hover:border-white/10">
                    <button onClick={() => toggleSession(session.id)} className="flex w-full items-center justify-between p-3.5 text-left">
                      <div className="flex items-center gap-3">
                        <div className="grid h-7 w-7 place-items-center rounded-lg bg-violet/[0.08] text-violet">
                          <MessageSquare size={13} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white/75">{session.title ?? "Untitled conversation"}</p>
                          <p className="mt-0.5 text-[9px] text-white/32">{session.started_at ? new Date(session.started_at).toLocaleString() : "—"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-md border px-1.5 py-0.5 text-[9px] ${session.status === "active" ? "border-emerald/30 text-emerald" : "border-white/12 text-white/28"}`}>
                          {session.status}
                        </span>
                        {isExpanded ? <ChevronUp size={12} className="text-white/28" /> : <ChevronDown size={12} className="text-white/28" />}
                      </div>
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden border-t border-white/[0.04]"
                        >
                          <div className="max-h-96 space-y-2 overflow-y-auto p-4">
                            {loadingMsgs === session.id ? (
                              <div className="flex items-center gap-2 text-[11px] text-white/38">
                                <Loader2 size={13} className="animate-spin" /> Loading messages...
                              </div>
                            ) : sessionMessages.length === 0 ? (
                              <p className="text-[11px] text-white/32">No messages found.</p>
                            ) : (
                              sessionMessages.map(msg => (
                                <div
                                  key={msg.id}
                                  className={`rounded-xl border p-3 ${msg.role === "user" ? "ml-0 mr-12 border-white/[0.07] bg-white/[0.02]" : "ml-12 mr-0 border-violet/15 bg-violet/[0.04]"}`}
                                >
                                  <div className="flex items-center justify-between">
                                    <p className={`text-[9px] font-bold uppercase tracking-wider ${msg.role === "user" ? "text-white/35" : "text-violet/60"}`}>{msg.role}</p>
                                    <p className="text-[9px] text-white/22">{msg.created_at ? new Date(msg.created_at).toLocaleTimeString() : ""}</p>
                                  </div>
                                  <p className="mt-1 text-[11px] leading-relaxed text-white/68">{msg.content}</p>
                                </div>
                              ))
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        {sessions.length === 0 && <p className="py-8 text-center text-sm text-white/38">No conversations recorded yet.</p>}
      </div>
    </div>
  );
}

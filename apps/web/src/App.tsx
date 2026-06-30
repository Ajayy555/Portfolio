import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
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
    <main className="min-h-screen overflow-hidden bg-midnight text-white">
      <div className="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-cyan via-violet to-ember transition-all duration-150" style={{ width: `${scrollProgress}%` }} />
      <section className="relative px-5 py-5 sm:px-8 lg:px-12">
        <div className="quantum-grid" />
        <Nav />
        {children}
      </section>
      <AssistantWidget />
    </main>
  );
}

/* ─── Nav with Mobile Hamburger ─── */
function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="relative z-10 mx-auto max-w-7xl border-b border-white/10 pb-4">
      <div className="flex items-center justify-between">
        <a className="flex items-center gap-3" href="/">
          <div className="grid h-9 w-9 place-items-center border border-cyan/35 bg-cyan/10 text-cyan">
            <Sparkles size={16} />
          </div>
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-cyan">Ajay</p>
            <p className="text-[11px] text-white/45">MERN-Stack · AI Web App Developer</p>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 sm:flex">
          <a className="text-sm text-white/55 transition hover:text-cyan" href="/projects">Projects</a>
          <a className="text-sm text-white/55 transition hover:text-cyan" href="/#experience">Experience</a>
          <a className="text-sm text-white/55 transition hover:text-cyan" href="/#stack">Stack</a>
          <a
            className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-medium text-white/65 transition hover:border-cyan/50 hover:text-cyan"
            href="/Ajay_Resume_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={13} />
            Resume
          </a>
          <a
            className="inline-flex items-center gap-1.5 border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition hover:bg-emerald-400/20"
            href="mailto:ajaysood294@gmail.com"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="grid h-9 w-9 place-items-center border border-white/15 text-white/60 transition hover:text-cyan sm:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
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
              <a className="text-sm text-white/55 transition hover:text-cyan" href="/projects" onClick={() => setMobileOpen(false)}>Projects</a>
              <a className="text-sm text-white/55 transition hover:text-cyan" href="/#experience" onClick={() => setMobileOpen(false)}>Experience</a>
              <a className="text-sm text-white/55 transition hover:text-cyan" href="/#stack" onClick={() => setMobileOpen(false)}>Stack</a>
              <a className="inline-flex items-center gap-1.5 text-sm text-white/55 transition hover:text-cyan" href="/Ajay_Resume_2026.pdf" target="_blank" rel="noopener noreferrer">
                <Download size={13} /> Resume PDF
              </a>
              <a className="inline-flex items-center gap-1.5 text-sm text-emerald-400" href="mailto:ajaysood294@gmail.com">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Available for hire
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
    <div className="relative z-10 mx-auto max-w-7xl py-16 lg:py-24">
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_380px]">
        {/* Left — text content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="mb-5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
              <MapPin size={12} />
              Chandigarh, India
            </span>
            <span className="text-white/20">·</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
              <Mic size={12} />
              AI-assisted portfolio
            </span>
          </div>

          <h1 className="hero-gradient-text font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile?.display_name ?? "Ajay"}
          </h1>

          <p className="mt-4 text-lg font-medium text-cyan/90 sm:text-xl">
            <TypeWriter text="MERN-Stack Developer · AI-Integrated Web Apps" speed={45} />
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-white/55">
            {profile?.bio ?? "MERN Stack Developer with 1.5+ years shipping production SaaS — AI receptionist platforms, multi-portal dashboards, and real-time React/Node.js systems."}
          </p>

          {loadError ? <p className="mt-3 text-sm text-ember">{loadError}</p> : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="group inline-flex items-center gap-2 bg-cyan px-5 py-2.5 text-sm font-semibold text-midnight transition hover:bg-white hover:shadow-[0_0_30px_rgba(77,233,255,0.3)]"
              href="/projects"
            >
              <BriefcaseBusiness size={16} />
              View Projects
            </a>
            <a
              className="inline-flex items-center gap-2 border border-emerald-400/30 bg-emerald-400/10 px-5 py-2.5 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/20"
              href="https://wa.me/918054226467"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              className="inline-flex items-center gap-2 border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/75 transition hover:border-cyan/45 hover:text-cyan"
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
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, duration: 0.65 }} className="flex flex-col gap-4">
          <div className="relative mx-auto w-56 lg:mx-0">
            <div className="profile-photo-ring">
              <img
                src="/profile.png"
                alt="Ajay — MERN-Stack Developer"
                className="h-full w-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            </div>
            <div className="absolute -bottom-2 -right-2 border border-cyan/25 bg-midnight px-2.5 py-1 text-[10px] font-semibold text-cyan">
              1.5+ yrs prod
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
                transition={{ delay: 0.3 + i * 0.08 }}
                whileHover={{ y: -3, borderColor: "rgba(77,233,255,0.3)" }}
                className="border border-white/8 bg-white/[0.03] p-3 text-center transition-colors"
              >
                <p className="font-display text-lg font-semibold text-cyan">{stat.v}</p>
                <p className="mt-0.5 text-[10px] text-white/42">{stat.l}</p>
              </motion.div>
            ))}
          </div>

          {featuredProjects.length > 0 && (
            <div className="space-y-1.5">
              {featuredProjects.slice(0, 2).map((p) => (
                <a key={p.id} href={`/projects/${p.slug}`} className="group flex items-center justify-between border border-white/8 bg-white/[0.025] px-3 py-2 text-xs transition hover:border-cyan/35">
                  <span className="text-white/65 group-hover:text-white">{p.title}</span>
                  <ArrowUpRight size={13} className="text-white/30 transition group-hover:text-cyan" />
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
  return <>{displayed}<span className="animate-pulse text-cyan">|</span></>;
}

/* ─── Skeleton Loader ─── */
function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/8 ${className}`} />;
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
    <div className="relative z-10 mx-auto max-w-7xl space-y-24 pb-28">
      <Projects projects={portfolio?.projects ?? []} />
      <Experience experiences={portfolio?.experiences ?? []} />
      <Skills skills={portfolio?.skills ?? []} />
      <Services services={portfolio?.services ?? []} />
      <ContactSection email={portfolio?.profile?.email ?? "ajaysood294@gmail.com"} />
    </div>
  );
}

function SectionHeading({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan">{kicker}</p>
      <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      {copy ? <p className="mt-3 max-w-2xl text-sm leading-6 text-white/48">{copy}</p> : null}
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
      <a className="mt-6 inline-flex items-center gap-2 border border-white/12 px-4 py-2.5 text-xs font-semibold text-white/60 transition hover:border-cyan/40 hover:text-cyan" href="/projects">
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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="project-card group grid gap-4 border border-white/8 bg-white/[0.025] p-5 transition-all hover:border-cyan/35 lg:grid-cols-[1fr_220px]"
    >
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs text-cyan/80">{project.subtitle}</span>
        </div>
        <a href={`/projects/${project.slug}`} className="block text-xl font-semibold transition hover:text-cyan">
          {project.title}
        </a>
        <p className="mt-2 text-sm leading-6 text-white/55">{project.summary}</p>
        {(project.problem || project.impact) && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.problem && (
              <div className="border-l-2 border-cyan/25 pl-3">
                <p className="text-[10px] uppercase tracking-wider text-white/30">Problem</p>
                <p className="mt-1 text-xs leading-5 text-white/52">{project.problem}</p>
              </div>
            )}
            {project.impact && (
              <div className="border-l-2 border-violet/25 pl-3">
                <p className="text-[10px] uppercase tracking-wider text-white/30">Impact</p>
                <p className="mt-1 text-xs leading-5 text-white/52">{project.impact}</p>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 border border-white/8 bg-midnight/50 p-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-white/30">Role</p>
          <p className="mt-1 text-sm font-medium text-white/80">{project.role}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech_stack.slice(0, 6).map((tech) => (
            <span key={tech} className="border border-white/8 bg-white/[0.03] px-2 py-0.5 text-[10px] text-white/50">
              {tech}
            </span>
          ))}
        </div>
        <a href={`/projects/${project.slug}`} className="mt-auto inline-flex items-center gap-1 text-xs text-white/40 transition hover:text-cyan">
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
      <div className="relative space-y-4 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-cyan/30 before:via-violet/20 before:to-transparent">
        {experiences.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.07 }}
            className="relative grid gap-4 pl-8 sm:grid-cols-[140px_1fr]"
          >
            <span className="absolute left-[9px] top-2 h-2.5 w-2.5 border border-cyan bg-midnight" />
            <p className="text-xs text-white/38 sm:text-right">
              {exp.start_date?.slice(0, 7)} –{" "}
              {exp.is_current ? <span className="text-emerald-400">Present</span> : exp.end_date?.slice(0, 7)}
            </p>
            <div className="border border-white/8 bg-white/[0.025] p-4 transition hover:border-white/15">
              <p className="text-xs text-cyan/80">{exp.company}</p>
              <h3 className="mt-1 text-lg font-semibold">{exp.role}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{exp.summary}</p>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {exp.highlights.map((item) => (
                  <li key={item} className="border-l border-white/8 pl-3 text-xs leading-5 text-white/45">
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

/* ─── Skills — Clean Tag Layout ─── */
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
              className="grid items-start gap-4 sm:grid-cols-[100px_1fr]"
            >
              <div className="flex items-center gap-2 pt-1">
                <Icon size={14} className="text-cyan/70" />
                <p className="text-xs font-medium text-white/45">{category}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {categorySkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/72 transition hover:border-cyan/35 hover:text-cyan"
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
      <div className="grid gap-3 sm:grid-cols-2">
        {services.filter(s => s.featured).map((service, i) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="border border-white/8 bg-white/[0.025] p-5 transition hover:border-cyan/30"
          >
            <h3 className="font-display text-base font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/52">{service.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.deliverables.map((item) => (
                <span key={item} className="border border-cyan/15 bg-cyan/[0.07] px-2.5 py-1 text-[11px] text-cyan/80">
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

/* ─── Contact Section with Phone Input ─── */
function ContactSection({ email }: { email: string }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", need_summary: "" });
  const [phone, setPhone] = useState<string | undefined>("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPhoneError("");

    // Validate phone if provided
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

  return (
    <section id="contact">
      <SectionHeading kicker="Contact" title="Let's work together" copy="Available for full-time roles, contracts, and freelance projects." />
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Direct Channels Card */}
        <div className="flex flex-col justify-between border border-white/8 bg-white/[0.015] p-6 lg:p-8 backdrop-blur-md relative overflow-hidden">
          <div className="quantum-grid opacity-25" />
          <div className="relative z-10">
            <h3 className="font-display text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <Sparkles size={16} className="text-cyan animate-pulse" />
              Direct Channels
            </h3>
            <p className="text-xs text-white/40 mb-6">
              Reach out directly. Responses are usually within a few hours.
            </p>
            
            <div className="space-y-3">
              {[
                { href: `mailto:${email}`, icon: Mail, label: "Email", value: email, color: "text-cyan" },
                { href: "https://wa.me/918054226467", icon: MessageCircle, label: "WhatsApp", value: "+91-8054226467", color: "text-emerald-400" },
                { href: "tel:+916239043696", icon: Phone, label: "Phone", value: "+91-6239043696", color: "text-cyan" },
                { href: "https://linkedin.com/in/ajay-sood-7b4637308", icon: ExternalLink, label: "LinkedIn", value: "ajay-sood", color: "text-cyan" }
              ].map(({ href, icon: Icon, label, value, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-3 px-4 border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-cyan/20 transition-all"
                >
                  <div className={`grid h-8 w-8 place-items-center bg-white/[0.03] group-hover:bg-white/[0.08] ${color} transition-colors`}>
                    <Icon size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/30 uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-medium text-white/80 mt-0.5">{value}</p>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto text-white/20 group-hover:text-cyan transition-colors" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="mt-8 relative z-10">
            <a
              href="/Ajay_Resume_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-cyan/20 hover:border-cyan/50 bg-cyan/5 hover:bg-cyan/15 px-4 py-3 text-sm font-semibold text-cyan transition-all"
            >
              <Download size={15} />
              Download Resume PDF
            </a>
          </div>
        </div>

        {/* Lead form with phone */}
        <form className="space-y-3 flex flex-col justify-between border border-white/8 bg-white/[0.015] p-6 lg:p-8" onSubmit={submit}>
          <div>
            <p className="mb-4 font-display text-sm font-medium text-white/60">Drop a message:</p>
            <div className="space-y-3">
              <input
                className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
                placeholder="Your name *"
                required
                value={form.name}
                onChange={(e) => setForm(c => ({ ...c, name: e.target.value }))}
              />
              <input
                className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
                placeholder="Email address *"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm(c => ({ ...c, email: e.target.value }))}
              />
              <div className="w-full">
                <PhoneInput
                  international
                  defaultCountry="IN"
                  value={phone}
                  onChange={setPhone}
                  className="phone-input-custom w-full"
                  placeholder="Phone number (optional)"
                />
                {phoneError && <p className="mt-1 text-xs text-ember">{phoneError}</p>}
              </div>
              <input
                className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
                placeholder="Company / role (optional)"
                value={form.company}
                onChange={(e) => setForm(c => ({ ...c, company: e.target.value }))}
              />
              <textarea
                className="min-h-28 w-full resize-none border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
                placeholder="What do you need? *"
                required
                value={form.need_summary}
                onChange={(e) => setForm(c => ({ ...c, need_summary: e.target.value }))}
              />
            </div>
          </div>
          
          <button
            className="flex w-full items-center justify-center gap-2 bg-cyan px-5 py-3.5 text-sm font-semibold text-midnight transition hover:bg-white disabled:opacity-50 mt-4"
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending...</> : "Send message"}
          </button>
          {status === "success" && <p className="text-xs text-cyan mt-2">✓ Message sent! Ajay will reply shortly.</p>}
          {status === "error" && <p className="text-xs text-ember mt-2">Could not send. Email directly instead.</p>}
        </form>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-7xl border-t border-white/8 py-10">
      <div className="grid gap-8 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-cyan" />
            <p className="font-display text-sm font-semibold text-white/80">Ajay</p>
          </div>
          <p className="mt-2 text-xs leading-5 text-white/40">
            MERN-Stack Developer building AI-integrated web applications. Open to new opportunities.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/30">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2">
            <a href="/projects" className="text-xs text-white/50 transition hover:text-cyan">Projects</a>
            <a href="/#experience" className="text-xs text-white/50 transition hover:text-cyan">Experience</a>
            <a href="/#stack" className="text-xs text-white/50 transition hover:text-cyan">Tech Stack</a>
            <a href="/#contact" className="text-xs text-white/50 transition hover:text-cyan">Contact</a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/30">Connect</p>
          <div className="mt-3 flex flex-col gap-2">
            <a href="mailto:ajaysood294@gmail.com" className="text-xs text-white/50 transition hover:text-cyan">ajaysood294@gmail.com</a>
            <a href="https://wa.me/918054226467" className="text-xs text-white/50 transition hover:text-cyan">WhatsApp</a>
            <a href="https://linkedin.com/in/ajay-sood-7b4637308" target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 transition hover:text-cyan">LinkedIn</a>
            <a href="https://github.com/Ajayy555" target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 transition hover:text-cyan">GitHub</a>
          </div>
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
        <p className="text-[11px] text-white/25">© {new Date().getFullYear()} Ajay. All rights reserved.</p>
        <p className="text-[11px] text-white/25">Built with React, Node.js & AI ✨</p>
      </div>
    </footer>
  );
}

/* ─── Projects Index Page ─── */
function ProjectsIndex({ portfolio }: { portfolio: PortfolioPayload | null }) {
  return (
    <div className="relative z-10 mx-auto max-w-7xl py-12">
      <a href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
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

/* ─── Project Detail Page with Skeleton Loading ─── */
function ProjectDetail({ project, portfolio }: { project: Project | null; portfolio: PortfolioPayload | null }) {
  // Show skeleton while portfolio is loading
  if (!portfolio) {
    return (
      <div className="relative z-10 mx-auto max-w-7xl py-12">
        <a href="/projects" className="mb-8 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
          <ArrowLeft size={14} /> Back to projects
        </a>
        <ProjectSkeleton />
      </div>
    );
  }

  // Portfolio loaded but project not found
  if (!project) {
    return (
      <div className="relative z-10 mx-auto max-w-4xl py-20">
        <a href="/projects" className="inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
          <ArrowLeft size={14} /> Back to projects
        </a>
        <h1 className="mt-8 font-display text-4xl font-semibold">Project not found</h1>
        <p className="mt-4 text-sm text-white/45">This project slug was not found in the portfolio.</p>
        <a href="/projects" className="mt-6 inline-flex items-center gap-2 bg-cyan px-4 py-2 text-sm font-semibold text-midnight transition hover:bg-white">
          View all projects
        </a>
      </div>
    );
  }

  const related = portfolio.projects.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-12">
      <a href="/projects" className="mb-8 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
        <ArrowLeft size={14} /> Back to projects
      </a>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <article>
          <p className="text-xs uppercase tracking-widest text-cyan/80">Case study</p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/58">{project.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["Problem", project.problem], ["Solution", project.solution], ["Impact", project.impact]].map(([label, val]) =>
              val ? (
                <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[10px] uppercase tracking-wider text-cyan/70">{label}</p>
                  <p className="mt-2 text-xs leading-5 text-white/55">{val}</p>
                </motion.div>
              ) : null
            )}
          </div>
          <section className="mt-8 border border-white/8 bg-white/[0.025] p-5">
            <h2 className="font-display text-lg font-semibold">Engineering narrative</h2>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Ajay's work focused on production delivery: AI-integrated web apps, clean admin workflows, reliable REST API boundaries,
              role-aware behavior, data consistency, and responsive React interfaces — connecting third-party AI services, telephony APIs,
              and Google integrations with frontend UI in a live business environment.
            </p>
          </section>
        </article>
        <aside className="space-y-4">
          <div className="border border-white/8 bg-midnight/60 p-4">
            <p className="text-[10px] uppercase tracking-wider text-white/30">Role</p>
            <p className="mt-2 text-sm font-semibold">{project.role}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech_stack.map((tech) => (
                <span key={tech} className="border border-white/8 px-2 py-0.5 text-[10px] text-white/45">{tech}</span>
              ))}
            </div>
          </div>
          {related.length > 0 && (
            <div className="border border-white/8 bg-white/[0.025] p-4">
              <p className="text-[10px] uppercase tracking-wider text-white/30">Related work</p>
              <div className="mt-3 space-y-2">
                {related.map((item) => (
                  <a key={item.id} href={`/projects/${item.slug}`} className="block border border-white/8 p-2.5 text-xs text-white/55 transition hover:border-cyan/30 hover:text-cyan">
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
    if (!password) {
      setLoading(false);
      return;
    }

    const headers = { "x-admin-password": password };

    setLoading(true);
    Promise.all([
      fetch(`${API_URL}/api/leads`, { headers }).then(r => {
        if (r.status === 401) throw new Error("unauthorized");
        return r.json();
      }).then(d => setLeads(d.data ?? [])),
      fetch(`${API_URL}/api/admin/sessions`, { headers }).then(r => {
        if (r.status === 401) throw new Error("unauthorized");
        return r.json();
      }).then(d => setSessions(d.data ?? [])),
      fetch(`${API_URL}/api/admin/visitors`, { headers }).then(r => {
        if (r.status === 401) throw new Error("unauthorized");
        return r.json();
      }).then(d => setVisitors(d.data ?? []))
    ])
      .then(() => {
        setIsAuthenticated(true);
        sessionStorage.setItem("adminPass", password);
      })
      .catch((err) => {
        if (err.message === "unauthorized") {
          setIsAuthenticated(false);
          setAuthError("Incorrect password");
          sessionStorage.removeItem("adminPass");
        }
      })
      .finally(() => setLoading(false));
  }, [password]);

  if (!isAuthenticated && !loading) {
    return (
      <main className="min-h-screen bg-midnight text-white flex flex-col items-center justify-center p-6">
        <div className="quantum-grid opacity-20" />
        <div className="relative z-10 w-full max-w-sm border border-white/8 bg-white/[0.015] p-8 backdrop-blur-md rounded-lg text-center">
          <div className="grid h-12 w-12 mx-auto place-items-center border border-cyan/25 bg-cyan/10 text-cyan mb-4 rounded">
            <LockKeyhole size={24} />
          </div>
          <h2 className="font-display text-xl font-semibold mb-2">Private CMS</h2>
          <p className="text-xs text-white/40 mb-6">Enter admin password to access the control room.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const input = (e.currentTarget.elements.namedItem("pass") as HTMLInputElement).value;
              setPassword(input);
            }}
            className="flex flex-col gap-3"
          >
            <input
              name="pass"
              type="password"
              placeholder="Admin Password"
              className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan/45"
            />
            {authError && <p className="text-xs text-ember text-left">{authError}</p>}
            <button type="submit" className="w-full bg-cyan px-4 py-3 text-sm font-semibold text-midnight hover:bg-white transition">
              Unlock
            </button>
          </form>
          <a href="/" className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-cyan transition mt-6">
            <ArrowLeft size={12} /> Back to portfolio
          </a>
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
    <main className="min-h-screen bg-midnight text-white">
      <div className="grid min-h-screen lg:grid-cols-[220px_1fr]">
        {/* Sidebar */}
        <aside className="border-r border-white/8 bg-ink p-5 flex flex-col h-full">
          <div>
            <a className="flex items-center gap-2.5" href="/">
              <div className="grid h-9 w-9 place-items-center border border-cyan/25 bg-cyan/10 text-cyan">
                <Sparkles size={16} />
              </div>
              <div>
                <p className="font-display text-sm font-semibold">Control Room</p>
                <p className="text-[10px] text-white/40">Private CMS</p>
              </div>
            </a>
            <nav className="mt-8 space-y-1">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex w-full items-center gap-2.5 border px-3 py-2.5 text-xs transition ${
                    tab === id
                      ? "border-cyan/30 bg-cyan/10 text-cyan"
                      : "border-white/8 text-white/55 hover:border-cyan/20 hover:text-cyan"
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
          <div className="mt-auto pt-6 border-t border-white/8">
            <button
              onClick={() => {
                sessionStorage.removeItem("adminPass");
                setPassword("");
                setIsAuthenticated(false);
              }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-white/40 hover:text-ember transition"
            >
              <LockKeyhole size={14} /> Lock session
            </button>
            <a href="/" className="mt-2 flex w-full items-center gap-2.5 px-3 py-2 text-xs text-white/40 hover:text-cyan transition">
              <ArrowLeft size={14} /> Exit to portfolio
            </a>
          </div>
        </aside>

        {/* Main content */}
        <section className="p-6 lg:p-10 h-screen overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-full gap-2 text-white/50">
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
    { label: "Total Leads", value: String(leads.length), icon: Users, color: "text-cyan" },
    { label: "Today's Leads", value: String(todayLeads), icon: Zap, color: "text-emerald-400" },
    { label: "Conversations", value: String(sessions.length), icon: MessageSquare, color: "text-violet" },
    { label: "Today's Chats", value: String(todaySessions), icon: Clock, color: "text-ember" },
    { label: "Unique Visitors", value: String(visitors.length), icon: Eye, color: "text-cyan" }
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-cyan">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-sm text-white/50">Overview of your portfolio's activity and engagement.</p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="border border-white/8 bg-white/[0.025] p-4">
            <div className="flex items-center gap-2">
              <Icon size={14} className={color} />
              <p className="text-xs text-white/40">{label}</p>
            </div>
            <p className={`mt-2 font-display text-2xl font-semibold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Recent leads */}
      <div className="mt-10">
        <h2 className="font-display text-lg font-semibold">Recent Leads</h2>
        <div className="mt-4 space-y-2">
          {leads.slice(0, 5).map(lead => (
            <div key={lead.id} className="flex items-center justify-between border border-white/8 bg-white/[0.025] px-4 py-3">
              <div>
                <p className="text-sm font-medium text-white/80">{lead.name ?? "Anonymous"}</p>
                <p className="text-xs text-white/40">{lead.email} {lead.phone ? `· ${lead.phone}` : ""}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block border px-2 py-0.5 text-[10px] font-semibold ${
                  lead.status === "new" ? "border-cyan/30 text-cyan" :
                  lead.status === "contacted" ? "border-emerald-400/30 text-emerald-400" :
                  "border-white/20 text-white/40"
                }`}>{lead.status ?? "new"}</span>
                <p className="mt-1 text-[10px] text-white/30">{lead.created_at ? new Date(lead.created_at).toLocaleDateString() : "—"}</p>
              </div>
            </div>
          ))}
          {leads.length === 0 && <p className="text-sm text-white/40">No leads yet. Share your portfolio to start receiving leads.</p>}
        </div>
      </div>
    </div>
  );
}

function AdminLeads({ leads }: { leads: Lead[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-cyan">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">Leads</h1>
      <p className="mt-2 text-sm text-white/50">{leads.length} lead{leads.length !== 1 ? "s" : ""} captured.</p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="border-b border-white/10">
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Name</th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Email</th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Phone</th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Company</th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Message</th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Status</th>
              <th className="pb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id} className="border-b border-white/5 transition hover:bg-white/[0.02]">
                <td className="py-3 text-sm text-white/80">{lead.name ?? "—"}</td>
                <td className="py-3 text-sm text-cyan/80">{lead.email ?? "—"}</td>
                <td className="py-3 text-sm text-white/60">{lead.phone ?? "—"}</td>
                <td className="py-3 text-sm text-white/60">{lead.company ?? "—"}</td>
                <td className="max-w-[200px] truncate py-3 text-xs text-white/45">{lead.need_summary ?? "—"}</td>
                <td className="py-3">
                  <span className={`inline-block border px-2 py-0.5 text-[10px] font-semibold ${
                    lead.status === "new" ? "border-cyan/30 text-cyan" :
                    lead.status === "contacted" ? "border-emerald-400/30 text-emerald-400" :
                    "border-white/20 text-white/40"
                  }`}>{lead.status ?? "new"}</span>
                </td>
                <td className="py-3 text-xs text-white/30">{lead.created_at ? new Date(lead.created_at).toLocaleDateString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && <p className="py-8 text-center text-sm text-white/40">No leads yet.</p>}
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
    if (expandedId === sessionId) {
      setExpandedId(null);
      return;
    }

    setExpandedId(sessionId);

    if (!messages[sessionId]) {
      setLoadingMsgs(sessionId);
      try {
        const res = await fetch(`${API_URL}/api/admin/sessions/${sessionId}/messages`, {
          headers: { "x-admin-password": password }
        });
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
      if (!groups[ip]) {
        groups[ip] = { ip, sessions: [], visitor };
      }
      const g = groups[ip];
      if (g) {
        g.sessions.push(session);
      }
    });
    return Object.values(groups).sort((a, b) => {
      const aTime = Math.max(...a.sessions.map(s => s.last_message_at ? new Date(s.last_message_at).getTime() : 0));
      const bTime = Math.max(...b.sessions.map(s => s.last_message_at ? new Date(s.last_message_at).getTime() : 0));
      return bTime - aTime;
    });
  }, [sessions, visitorMap]);

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-cyan">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">Conversations</h1>
      <p className="mt-2 text-sm text-white/50">{sessions.length} conversation{sessions.length !== 1 ? "s" : ""} grouped by IP address.</p>

      <div className="mt-6 space-y-4">
        {groupedByIp.map(group => (
          <div key={group.ip} className="border border-white/8 bg-white/[0.015] p-5">
            {/* IP Group Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/8 pb-4 mb-4 gap-2">
              <div>
                <h3 className="font-display text-sm font-semibold text-cyan">💻 Client IP: {group.ip}</h3>
                {group.visitor && (
                  <p className="mt-1 text-[11px] text-white/35">
                    {String((group.visitor.traits as Record<string, unknown>)?.browser || "Browser")}{" "}
                    on {String((group.visitor.traits as Record<string, unknown>)?.os || "OS")} ·{" "}
                    {String((group.visitor.traits as Record<string, unknown>)?.screen || "Screen")} ·{" "}
                    {String((group.visitor.traits as Record<string, unknown>)?.timezone || "Timezone")}
                  </p>
                )}
              </div>
              <div className="text-right">
                <span className="inline-block border border-white/10 px-2 py-0.5 text-[10px] text-white/45">
                  {group.sessions.length} Session{group.sessions.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>

            {/* Group Sessions */}
            <div className="space-y-2">
              {group.sessions.map(session => {
                const isExpanded = expandedId === session.id;
                const sessionMessages = messages[session.id] ?? [];

                return (
                  <div key={session.id} className="border border-white/5 bg-white/[0.01] transition hover:border-white/10">
                    <button
                      onClick={() => toggleSession(session.id)}
                      className="flex w-full items-center justify-between p-3.5 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="grid h-7 w-7 place-items-center bg-white/[0.03] text-cyan">
                          <MessageSquare size={13} />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-white/80">{session.title ?? "Untitled conversation"}</p>
                          <p className="mt-0.5 text-[9px] text-white/35">
                            {session.started_at ? new Date(session.started_at).toLocaleString() : "—"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`border px-1.5 py-0.2 text-[9px] ${session.status === "active" ? "border-emerald-400/30 text-emerald-400" : "border-white/15 text-white/30"}`}>
                          {session.status}
                        </span>
                        {isExpanded ? <ChevronUp size={12} className="text-white/30" /> : <ChevronDown size={12} className="text-white/30" />}
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden border-t border-white/5"
                        >
                          <div className="max-h-96 space-y-2 overflow-y-auto p-4 bg-midnight/30">
                            {loadingMsgs === session.id ? (
                              <div className="flex items-center gap-2 text-[11px] text-white/40">
                                <Loader2 size={13} className="animate-spin" /> Loading messages...
                              </div>
                            ) : sessionMessages.length === 0 ? (
                                <p className="text-[11px] text-white/35">No messages found.</p>
                            ) : (
                              sessionMessages.map(msg => (
                                <div
                                  key={msg.id}
                                  className={`border p-3 ${
                                    msg.role === "user"
                                      ? "ml-0 mr-12 border-white/8 bg-white/[0.02]"
                                      : "ml-12 mr-0 border-cyan/15 bg-cyan/[0.03]"
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <p className={`text-[9px] font-semibold uppercase tracking-wider ${msg.role === "user" ? "text-white/40" : "text-cyan/60"}`}>
                                      {msg.role}
                                    </p>
                                    <p className="text-[9px] text-white/25">{msg.created_at ? new Date(msg.created_at).toLocaleTimeString() : ""}</p>
                                  </div>
                                  <p className="mt-1 text-[11px] leading-relaxed text-white/70">{msg.content}</p>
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
        {sessions.length === 0 && <p className="py-8 text-center text-sm text-white/40">No conversations recorded yet. Chat interactions will appear here.</p>}
      </div>
    </div>
  );
}

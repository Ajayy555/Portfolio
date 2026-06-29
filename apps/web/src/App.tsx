import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  Layers3,
  LockKeyhole,
  MapPin,
  Mic,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  MessageCircle,
  Mail,
  Phone
} from "lucide-react";
import { motion } from "framer-motion";
import type { PortfolioPayload, Project, Skill } from "@portfolio/types";
import { AssistantWidget } from "./components/AssistantWidget";
import { createLead, getPortfolio } from "./lib/api";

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

  // Admin route — hidden from nav, accessible directly
  if (route.startsWith("/admin")) return <AdminShell />;

  if (route === "/projects") {
    return (
      <Shell scrollProgress={scrollProgress}>
        <ProjectsIndex portfolio={portfolio} />
      </Shell>
    );
  }

  if (route.startsWith("/projects/")) {
    const slug = route.split("/").filter(Boolean)[1];
    const project = portfolio?.projects.find((item) => item.slug === slug) ?? null;
    return (
      <Shell scrollProgress={scrollProgress}>
        <ProjectDetail project={project} portfolio={portfolio} />
      </Shell>
    );
  }

  return (
    <Shell scrollProgress={scrollProgress}>
      <Hero portfolio={portfolio} loadError={loadError} />
      <PortfolioSections portfolio={portfolio} />
    </Shell>
  );
}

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

function Nav() {
  return (
    <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 pb-4">
      <a className="flex items-center gap-3" href="/">
        <div className="grid h-9 w-9 place-items-center border border-cyan/35 bg-cyan/10 text-cyan">
          <Sparkles size={16} />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan">Ajay Sood</p>
          <p className="text-[11px] text-white/45">Full-Stack · AI Web App Developer</p>
        </div>
      </a>
      <div className="flex items-center gap-2 sm:gap-4">
        <a className="hidden text-sm text-white/55 transition hover:text-cyan sm:block" href="/projects">Projects</a>
        <a className="hidden text-sm text-white/55 transition hover:text-cyan sm:block" href="/#experience">Experience</a>
        <a className="hidden text-sm text-white/55 transition hover:text-cyan sm:block" href="/#stack">Stack</a>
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
          href={`mailto:ajaysood294@gmail.com`}
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Available
        </a>
      </div>
    </nav>
  );
}

function Hero({ portfolio, loadError }: { portfolio: PortfolioPayload | null; loadError: string | null }) {
  const profile = portfolio?.profile;
  const featuredProjects = portfolio?.projects.filter((p) => p.featured).slice(0, 3) ?? [];

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-16 lg:py-24">
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_380px]">
        {/* Left — text content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          {/* Location badge */}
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

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile?.display_name ?? "Ajay Sood"}
          </h1>

          <p className="mt-4 text-lg font-medium text-cyan/90 sm:text-xl">
            Full-Stack Developer · AI-Integrated Web Apps
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-white/55">
            {profile?.bio ?? "MERN Stack Developer with 1.5+ years shipping production SaaS — AI receptionist platforms, multi-portal dashboards, and real-time React/Node.js systems."}
          </p>

          {loadError ? <p className="mt-3 text-sm text-ember">{loadError}</p> : null}

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 bg-cyan px-5 py-2.5 text-sm font-semibold text-midnight transition hover:bg-white"
              href="/projects"
            >
              <BriefcaseBusiness size={16} />
              View Projects
            </a>
            <a
              className="inline-flex items-center gap-2 border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/75 transition hover:border-cyan/45 hover:text-cyan"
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
          {/* Profile photo */}
          <div className="relative mx-auto w-56 lg:mx-0">
            <div className="profile-photo-ring">
              <img
                src="/profile.png"
                alt="Ajay Sood — Full-Stack Developer"
                className="h-full w-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            </div>
            <div className="absolute -bottom-2 -right-2 border border-cyan/25 bg-midnight px-2.5 py-1 text-[10px] font-semibold text-cyan">
              1.5+ yrs prod
            </div>
          </div>

          {/* Compact stat pills */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            {[
              { v: "Rexpt", l: "AI SaaS Platform" },
              { v: "5+", l: "API Integrations" },
              { v: "RBAC", l: "Multi-role Auth" },
              { v: "3", l: "Live Portals Shipped" }
            ].map(stat => (
              <motion.div key={stat.l} whileHover={{ y: -2 }} className="border border-white/8 bg-white/[0.03] p-3 text-center">
                <p className="text-lg font-semibold text-cyan">{stat.v}</p>
                <p className="mt-0.5 text-[10px] text-white/42">{stat.l}</p>
              </motion.div>
            ))}
          </div>

          {/* Featured projects preview */}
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

function PortfolioSections({ portfolio }: { portfolio: PortfolioPayload | null }) {
  return (
    <div className="relative z-10 mx-auto max-w-7xl space-y-20 pb-28">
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
    <div className="mb-8">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan">{kicker}</p>
      <h2 className="mt-2 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      {copy ? <p className="mt-3 max-w-2xl text-sm leading-6 text-white/48">{copy}</p> : null}
    </div>
  );
}

function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="work">
      <SectionHeading kicker="Case studies" title="Production work with real engineering detail" />
      <div className="space-y-4">
        {projects.filter(p => p.featured).map((project, index) => (
          <ProjectBand key={project.id} project={project} index={index} />
        ))}
      </div>
      <a className="mt-5 inline-flex items-center gap-2 border border-white/12 px-4 py-2.5 text-xs font-semibold text-white/60 transition hover:border-cyan/40 hover:text-cyan" href="/projects">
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
      className="group grid gap-4 border border-white/8 bg-white/[0.025] p-5 transition hover:border-cyan/35 lg:grid-cols-[1fr_220px]"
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
              <div className="border-l border-cyan/25 pl-3">
                <p className="text-[10px] uppercase tracking-wider text-white/30">Problem</p>
                <p className="mt-1 text-xs leading-5 text-white/52">{project.problem}</p>
              </div>
            )}
            {project.impact && (
              <div className="border-l border-violet/25 pl-3">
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

function Experience({ experiences }: { experiences: PortfolioPayload["experiences"] }) {
  return (
    <section id="experience">
      <SectionHeading kicker="Experience" title="Where I've built production systems" />
      <div className="relative space-y-3 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-white/8">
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
            <div className="border border-white/8 bg-white/[0.025] p-4">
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

function Services({ services }: { services: PortfolioPayload["services"] }) {
  return (
    <section>
      <SectionHeading kicker="Services" title="What I can build for your team" />
      <div className="grid gap-3 sm:grid-cols-2">
        {services.filter(s => s.featured).map((service) => (
          <article key={service.id} className="border border-white/8 bg-white/[0.025] p-5 transition hover:border-cyan/30">
            <h3 className="text-base font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/52">{service.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.deliverables.map((item) => (
                <span key={item} className="border border-cyan/15 bg-cyan/[0.07] px-2.5 py-1 text-[11px] text-cyan/80">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ email }: { email: string }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", need_summary: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    try {
      await createLead({ name: form.name, email: form.email, company: form.company, need_summary: form.need_summary, source: "portfolio_contact" });
      setStatus("success");
      setForm({ name: "", email: "", company: "", need_summary: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact">
      <SectionHeading kicker="Contact" title="Let's work together" copy="Available for full-time roles, contracts, and freelance projects." />
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Direct contact options */}
        <div className="space-y-4">
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${email}`}
              className="group flex items-center gap-4 border border-white/8 bg-white/[0.025] p-4 transition hover:border-cyan/35"
            >
              <div className="grid h-10 w-10 flex-shrink-0 place-items-center border border-white/10 bg-white/[0.04] text-cyan">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs text-white/40">Email</p>
                <p className="text-sm font-medium text-white/80 transition group-hover:text-cyan">{email}</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto text-white/20 transition group-hover:text-cyan" />
            </a>
            <a
              href="https://wa.me/918054226467"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border border-emerald-400/15 bg-emerald-400/[0.04] p-4 transition hover:border-emerald-400/40 hover:bg-emerald-400/[0.08]"
            >
              <div className="grid h-10 w-10 flex-shrink-0 place-items-center border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                <MessageCircle size={18} />
              </div>
              <div>
                <p className="text-xs text-white/40">WhatsApp</p>
                <p className="text-sm font-medium text-white/80 transition group-hover:text-emerald-400">+91-8054226467</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto text-white/20 transition group-hover:text-emerald-400" />
            </a>
            <a
              href="tel:+916239043696"
              className="group flex items-center gap-4 border border-white/8 bg-white/[0.025] p-4 transition hover:border-cyan/35"
            >
              <div className="grid h-10 w-10 flex-shrink-0 place-items-center border border-white/10 bg-white/[0.04] text-cyan">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs text-white/40">Phone</p>
                <p className="text-sm font-medium text-white/80 transition group-hover:text-cyan">+91-6239043696</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto text-white/20 transition group-hover:text-cyan" />
            </a>
            <a
              href="https://linkedin.com/in/ajay-sood-7b4637308"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border border-white/8 bg-white/[0.025] p-4 transition hover:border-cyan/35"
            >
              <div className="grid h-10 w-10 flex-shrink-0 place-items-center border border-white/10 bg-white/[0.04] text-cyan">
                <ExternalLink size={18} />
              </div>
              <div>
                <p className="text-xs text-white/40">LinkedIn</p>
                <p className="text-sm font-medium text-white/80 transition group-hover:text-cyan">linkedin.com/in/ajay-sood-7b4637308</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto text-white/20 transition group-hover:text-cyan" />
            </a>
          </div>
          <a
            href="/Ajay_Resume_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cyan/25 px-4 py-2.5 text-sm font-semibold text-cyan transition hover:bg-cyan hover:text-midnight"
          >
            <Download size={16} />
            Download Resume PDF
          </a>
        </div>

        {/* Lead form */}
        <form className="space-y-3" onSubmit={submit}>
          <p className="mb-4 text-sm font-medium text-white/60">Or drop a quick message:</p>
          <input
            className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm(c => ({ ...c, name: e.target.value }))}
          />
          <input
            className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
            placeholder="Email address"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm(c => ({ ...c, email: e.target.value }))}
          />
          <input
            className="w-full border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
            placeholder="Company / role (optional)"
            value={form.company}
            onChange={(e) => setForm(c => ({ ...c, company: e.target.value }))}
          />
          <textarea
            className="min-h-24 w-full resize-none border border-white/8 bg-midnight/60 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-cyan/45"
            placeholder="What do you need?"
            value={form.need_summary}
            onChange={(e) => setForm(c => ({ ...c, need_summary: e.target.value }))}
          />
          <button className="w-full bg-cyan px-5 py-3 text-sm font-semibold text-midnight transition hover:bg-white" disabled={status === "sending"} type="submit">
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "success" && <p className="text-xs text-cyan">Message sent! Ajay will reply shortly.</p>}
          {status === "error" && <p className="text-xs text-ember">Could not send. Email directly instead.</p>}
        </form>
      </div>
    </section>
  );
}

/* ─── Projects Index ─── */
function ProjectsIndex({ portfolio }: { portfolio: PortfolioPayload | null }) {
  return (
    <div className="relative z-10 mx-auto max-w-7xl py-12">
      <a href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
        <ArrowLeft size={14} />
        Back home
      </a>
      <SectionHeading kicker="Projects" title="All production case studies" copy="Built from resume — problem, solution, role, stack, and impact." />
      <div className="space-y-4">
        {(portfolio?.projects ?? []).map((project, index) => (
          <ProjectBand key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}

/* ─── Project Detail ─── */
function ProjectDetail({ project, portfolio }: { project: Project | null; portfolio: PortfolioPayload | null }) {
  if (!project) {
    return (
      <div className="relative z-10 mx-auto max-w-4xl py-20">
        <a href="/projects" className="inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
          <ArrowLeft size={14} /> Back to projects
        </a>
        <h1 className="mt-8 text-4xl font-semibold">Project not found</h1>
        <p className="mt-4 text-sm text-white/45">{portfolio ? "This project slug was not found." : "Loading portfolio..."}</p>
      </div>
    );
  }

  const related = portfolio?.projects.filter((item) => item.id !== project.id).slice(0, 3) ?? [];

  return (
    <div className="relative z-10 mx-auto max-w-7xl py-12">
      <a href="/projects" className="mb-8 inline-flex items-center gap-2 text-xs text-white/45 transition hover:text-cyan">
        <ArrowLeft size={14} /> Back to projects
      </a>
      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <article>
          <p className="text-xs uppercase tracking-widest text-cyan/80">Case study</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/58">{project.summary}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["Problem", project.problem], ["Solution", project.solution], ["Impact", project.impact]].map(([label, val]) =>
              val ? (
                <div key={label} className="border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-[10px] uppercase tracking-wider text-cyan/70">{label}</p>
                  <p className="mt-2 text-xs leading-5 text-white/55">{val}</p>
                </div>
              ) : null
            )}
          </div>
          <section className="mt-8 border border-white/8 bg-white/[0.025] p-5">
            <h2 className="text-lg font-semibold">Engineering narrative</h2>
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
      </div>
    </div>
  );
}

/* ─── Admin Shell (hidden from nav) ─── */
function AdminShell() {
  const [portfolio, setPortfolio] = useState<PortfolioPayload | null>(null);
  useEffect(() => { getPortfolio().then(setPortfolio).catch(() => {}); }, []);
  const projects = portfolio?.projects ?? [];
  const skills = portfolio?.skills ?? [];

  return (
    <main className="min-h-screen bg-midnight text-white">
      <div className="grid min-h-screen lg:grid-cols-[240px_1fr]">
        <aside className="border-r border-white/8 bg-ink p-5">
          <a className="flex items-center gap-2.5" href="/">
            <div className="grid h-9 w-9 place-items-center border border-cyan/25 bg-cyan/10 text-cyan">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold">Control Room</p>
              <p className="text-[10px] text-white/40">Private CMS</p>
            </div>
          </a>
          <nav className="mt-6 space-y-1">
            {["Dashboard", "Projects", "Docs", "Agent", "Leads", "Analytics"].map((item) => (
              <a key={item} className="block border border-white/8 px-3 py-2 text-xs text-white/55 transition hover:border-cyan/35 hover:text-cyan" href={`/admin/${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </nav>
        </aside>
        <section className="p-6 lg:p-10">
          <p className="text-xs uppercase tracking-widest text-cyan">Admin v1</p>
          <h1 className="mt-2 text-3xl font-semibold">Portfolio control room</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">
            Admin shell — not linked from public site. Full CRUD connects after Supabase auth is configured.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {[["Projects", String(projects.length)], ["Featured", String(projects.filter(p => p.featured).length)], ["Skills", String(skills.length)], ["Voice", "Groq+EL"]].map(([label, val]) => (
              <div key={label} className="border border-white/8 bg-white/[0.025] p-4">
                <p className="text-2xl font-semibold text-cyan">{val}</p>
                <p className="mt-1 text-xs text-white/45">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

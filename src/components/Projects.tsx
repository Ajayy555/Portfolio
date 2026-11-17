import { useState } from "react";
import { ArrowUpRight, Zap, Check, Sparkles, Layers } from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";
import { CaseStudyModal } from "./CaseStudyModal";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    "All",
    "AI & Telephony",
    "CRM & Realtime",
    "Full Stack SaaS",
    "Backend Systems",
  ];

  const filtered =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
              <Zap size={12} className="text-brand-600 dark:text-brand-400" />
              <span>Production Architecture &amp; Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Featured Commercial Deliverables
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl font-normal">
              Shipped at DesignersX. Each case study covers the architecture challenge, the implementation path, and measurable production impact.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards List */}
        <div className="space-y-6">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className="bg-slate-50/70 dark:bg-slate-900/60 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-lg transition-all group"
            >
              <div className="grid lg:grid-cols-[1fr_330px] gap-8">
                {/* Left Column: Narrative */}
                <div className="flex flex-col">
                  {/* Category Pill */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                        ★ Primary Production Deliverable
                      </span>
                    )}
                    <span className="text-xs text-slate-400 font-mono ml-auto">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-brand-600 dark:text-brand-400 mt-1">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {project.summary}
                  </p>

                  {/* Problem & Solution Mini Cards */}
                  <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800/80">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 block mb-1">
                        Problem
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-brand-50/50 dark:bg-brand-950/30 border border-brand-100 dark:border-brand-900/40">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 block mb-1">
                        Solution
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Meta & Actions */}
                <div className="flex flex-col justify-between pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800 lg:pl-8">
                  <div>
                    <div className="mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                        Role
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                        {project.role}
                      </span>
                    </div>

                    <div className="mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                        Key Impact
                      </span>
                      <div className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300 leading-snug font-medium">
                        <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{project.impact}</span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-2">
                        Tech Stack
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech_stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Shipped
                    </span>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-brand-600 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-400 transition-colors shadow-2xs"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

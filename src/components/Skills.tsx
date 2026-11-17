import { Code2, Server, Database, Sparkles, Layers, Cpu, Check } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const categoryIcons: Record<string, typeof Code2> = {
  "Frontend Development": Code2,
  "Backend & Systems": Server,
  "Databases & ORM": Database,
  "AI & Telephony Integrations": Sparkles,
  "State & Architecture": Layers,
  "DevOps, Tools & Workflow": Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
            <Code2 size={12} className="text-brand-600 dark:text-brand-400" />
            <span>Architecture &amp; Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Technical Constellation
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal">
            Specialized in building full-lifecycle production systems. Real commercial use across all listed libraries and tools.
          </p>
        </div>

        {/* Skill Category Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skillGroups.map((group) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <div
                key={group.category}
                className="bg-slate-50/70 dark:bg-slate-900/60 rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200 dark:border-brand-800">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {group.category}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 font-normal">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center gap-1.5 shadow-2xs hover:border-brand-400 transition-colors"
                    >
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {skill.name}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-brand-600 dark:text-brand-400 px-1 py-0.5 rounded bg-brand-50 dark:bg-brand-950">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

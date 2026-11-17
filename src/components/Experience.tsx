import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";
import { portfolioData, Experience as ExpType } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
            <Briefcase size={12} className="text-brand-600 dark:text-brand-400" />
            <span>Production Engineering Track</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Work Experience &amp; Impact
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal">
            Proven track record taking full responsibility for frontend performance, telephony APIs, and role-based SaaS access control.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 sm:ml-5 space-y-10">
          {portfolioData.experiences.map((exp) => (
            <ExperienceItem key={exp.id} exp={exp} />
          ))}
        </div>

        {/* Education & Academic Qualifications */}
        <div className="mt-20">
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap className="text-brand-600 dark:text-brand-400" size={20} />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Education &amp; Academic Foundation
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {portfolioData.education?.map((edu, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between hover:border-brand-300 dark:hover:border-brand-700 transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                      {edu.period}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                      Score: {edu.score}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">
                    {edu.institution}
                  </p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal pt-3 border-t border-slate-100 dark:border-slate-800">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp }: { exp: ExpType }) {
  return (
    <div className="relative pl-7 sm:pl-9 group">
      {/* Node indicator */}
      <div
        className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 bg-white dark:bg-slate-950 transition-all ${
          exp.is_current
            ? "border-brand-600 ring-4 ring-brand-100 dark:ring-brand-900/50"
            : "border-slate-300 dark:border-slate-700 group-hover:border-brand-400"
        }`}
      />

      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition-all">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {exp.role}
              </h3>
              {exp.is_current && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Current
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mt-0.5">
              {exp.company}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {exp.start_date} – {exp.is_current ? "Present" : exp.end_date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              {exp.location}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 mb-5 font-normal leading-relaxed">
          {exp.summary}
        </p>

        {/* Highlights */}
        <ul className="space-y-2 mb-6">
          {exp.highlights.map((h, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
              <span className="leading-snug">{h}</span>
            </li>
          ))}
        </ul>

        {/* Technology Pills */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-800">
          {exp.technologies.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

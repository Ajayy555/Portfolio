import { useState } from "react";
import { Award, ZoomIn, X, ShieldCheck, Trophy, Users } from "lucide-react";
import { portfolioData, Award as AwardType } from "@/data/portfolio";

export function Awards() {
  const [selectedAward, setSelectedAward] = useState<AwardType | null>(null);

  return (
    <section id="awards" className="py-20 md:py-28 bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 mb-3">
            <Trophy size={12} className="text-amber-600 dark:text-amber-400" />
            <span>Honors &amp; Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Industry Recognition at DesignersX
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal">
            Honored with company awards for exceptional technical execution, production commitment, and collaborative team delivery.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {portfolioData.achievements.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedAward(item)}
              className="group cursor-pointer rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:border-brand-400 dark:hover:border-brand-600 hover:shadow-xl transition-all flex flex-col"
            >
              {/* Image Preview Box */}
              <div className="relative aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold shadow-lg">
                    <ZoomIn size={14} />
                    <span>Inspect Award</span>
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 mb-2">
                    {item.badge}
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>DesignersX Pvt Ltd</span>
                  <span>{item.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {selectedAward && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white dark:bg-slate-900 rounded-3xl p-5 overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">
                  {selectedAward.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedAward.subtitle}
                </p>
              </div>
              <button
                onClick={() => setSelectedAward(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-[16/11] w-full mt-3 bg-slate-950 rounded-2xl overflow-hidden">
              <img
                src={selectedAward.image}
                alt={selectedAward.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

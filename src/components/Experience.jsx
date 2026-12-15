import { Briefcase, ChevronRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

// 2. EXPERIENCE SECTION
export default function Experience({ darkMode }) {
  return (
    <section id="experience" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest mb-2">
            <Briefcase className="w-4 h-4" />
            <span>Career Trajectory</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Work Experience</h2>
        </div>
        <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          Delivering data accuracy, scalable ETL workflows, and business insights
        </p>
      </div>

      <div className="relative space-y-6 before:absolute before:inset-y-2 before:left-4 sm:before:left-6 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-cyan-500/50 before:to-transparent">
        {PORTFOLIO_DATA.experience.map((exp) => (
          <div key={exp.id} className="relative pl-12 sm:pl-16">
            {/* Timeline Dot */}
            <div
              className={`absolute left-2 sm:left-4 top-6 w-4 h-4 rounded-full border-4 ${
                exp.current
                  ? "bg-emerald-400 border-slate-950 ring-4 ring-emerald-500/20"
                  : "bg-cyan-400 border-slate-950"
              }`}
            />

            <div
              className={`rounded-2xl border p-6 sm:p-7 transition-all ${
                darkMode
                  ? "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    {exp.current && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-base font-medium text-cyan-400 mt-0.5">{exp.company}</p>
                </div>

                <div
                  className={`text-sm font-mono px-3 py-1 rounded-lg self-start md:self-auto ${
                    darkMode
                      ? "bg-slate-950 text-slate-300 border border-slate-800"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {exp.period}
                </div>
              </div>

              <p
                className={`text-sm sm:text-base mb-4 ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {exp.description}
              </p>

              <ul className="space-y-2 mb-5">
                {exp.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2.5 text-sm ${
                      darkMode ? "text-slate-300/90" : "text-slate-700"
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-md text-xs font-medium ${
                      darkMode ? "bg-slate-800/90 text-slate-300" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

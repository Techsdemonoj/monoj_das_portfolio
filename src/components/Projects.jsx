import { FolderGit2, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

// 3. FEATURED PROJECTS SECTION
export default function Projects({ darkMode, onSelectProject }) {
  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FolderGit2 className="w-4 h-4" />
            <span>Engineering &amp; Analytics</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
        </div>
        <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          Click any project card to inspect architecture &amp; implementation details
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.projects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className={`group cursor-pointer rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1 ${
              darkMode
                ? "bg-slate-900/70 border-slate-800 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5"
                : "bg-white border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-lg"
            }`}
          >
            <div>
              {/* Top Metadata */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/25">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-slate-400">{project.timeline}</span>
              </div>

              {/* Title & Summary */}
              <h3 className="text-xl font-bold mb-2.5 group-hover:text-emerald-400 transition-colors flex items-start justify-between gap-2">
                <span>{project.title}</span>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-slate-500 group-hover:text-emerald-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>

              <p
                className={`text-sm leading-relaxed mb-5 ${
                  darkMode ? "text-slate-300/90" : "text-slate-600"
                }`}
              >
                {project.shortDesc}
              </p>

              {/* Key Metrics Mini Row */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border ${
                      darkMode
                        ? "bg-slate-950/70 border-slate-800/80"
                        : "bg-slate-50 border-slate-200/80"
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      {m.label}
                    </div>
                    <div className="text-xs font-semibold mt-0.5 truncate">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Stack Tags */}
            <div className="pt-4 border-t border-slate-800/50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.architecture.map((tech) => (
                  <span
                    key={tech}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono ${
                      darkMode ? "bg-slate-800 text-emerald-300" : "bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {tech}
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

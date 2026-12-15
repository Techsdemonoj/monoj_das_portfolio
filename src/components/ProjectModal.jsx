import { X, Layers } from "lucide-react";

// PROJECT TECHNICAL HIGHLIGHTS MODAL
export default function ProjectModal({ darkMode, project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-2xl border p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto ${
          darkMode
            ? "bg-slate-900 border-slate-700 text-slate-100"
            : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/60">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400">
                {project.category}
              </span>
              <span className="text-xs font-mono text-slate-400">{project.timeline}</span>
            </div>
            <h3 className="text-2xl font-bold">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project details"
            className={`p-2 rounded-lg border ${
              darkMode
                ? "border-slate-800 hover:bg-slate-800 text-slate-400"
                : "border-slate-200 hover:bg-slate-100 text-slate-600"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="py-5 space-y-6">
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {project.shortDesc}
          </p>

          {/* System Architecture Highlights */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Architecture &amp; Technical Highlights</span>
            </h4>
            <ul className="space-y-3">
              {project.technicalDetails.map((detail, index) => (
                <li
                  key={index}
                  className={`p-3.5 rounded-xl border text-sm flex items-start gap-3 ${
                    darkMode
                      ? "bg-slate-950/70 border-slate-800 text-slate-300"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack Badges */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2.5">
              Core Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.architecture.map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium ${
                    darkMode
                      ? "bg-slate-800 text-emerald-300 border border-slate-700"
                      : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-slate-800/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-slate-950 hover:opacity-95 transition-opacity"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}

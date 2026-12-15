import { GraduationCap, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

// 5. EDUCATION SECTION
export default function Education({ darkMode }) {
  return (
    <section id="education" className="scroll-mt-24 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>Academic Background</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Education</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.education.map((edu) => (
          <div
            key={edu.id}
            className={`rounded-2xl border p-6 flex flex-col justify-between ${
              darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div>
              <span className="inline-block text-xs font-mono px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
                {edu.period}
              </span>
              <h3 className="text-lg font-bold mb-1">{edu.degree}</h3>
              <p className="text-sm font-medium text-cyan-400 mb-2">{edu.institution}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-3 border-t border-slate-800/40">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{edu.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

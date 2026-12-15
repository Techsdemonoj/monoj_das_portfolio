import { useState } from "react";
import { Database, Cloud, Code2, BarChart3, Terminal, Cpu } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

// Helper to render skill category icon
const renderCategoryIcon = (iconName) => {
  switch (iconName) {
    case "Database":
      return <Database className="w-5 h-5 text-emerald-400" />;
    case "Cloud":
      return <Cloud className="w-5 h-5 text-cyan-400" />;
    case "Code2":
      return <Code2 className="w-5 h-5 text-blue-400" />;
    case "BarChart3":
      return <BarChart3 className="w-5 h-5 text-teal-400" />;
    default:
      return <Terminal className="w-5 h-5 text-emerald-400" />;
  }
};

// 4. TECHNICAL SKILLS SECTION (Interactive Category Filter)
export default function Skills({ darkMode }) {
  const [activeSkillCategory, setActiveSkillCategory] = useState("All");

  // Filter skills based on active tab
  const filteredSkillGroups =
    activeSkillCategory === "All"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((group) => group.category === activeSkillCategory);

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest mb-2">
            <Cpu className="w-4 h-4" />
            <span>Capabilities &amp; Tooling</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Technical Skills</h2>
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {["All", ...PORTFOLIO_DATA.skills.map((s) => s.category)].map((cat) => {
            const active = activeSkillCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveSkillCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                    : darkMode
                    ? "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSkillGroups.map((group) => (
          <div
            key={group.category}
            className={`rounded-2xl border p-6 transition-all ${
              darkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className={`p-2.5 rounded-xl ${
                  darkMode ? "bg-slate-950 border border-slate-800" : "bg-slate-100"
                }`}
              >
                {renderCategoryIcon(group.icon)}
              </div>
              <h3 className="text-lg font-bold">{group.category}</h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {group.items.map((skill) => (
                <div
                  key={skill.name}
                  className={`group flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm transition-all ${
                    darkMode
                      ? "bg-slate-950/80 border-slate-800 hover:border-emerald-500/40"
                      : "bg-slate-50 border-slate-200 hover:border-emerald-500"
                  }`}
                >
                  <span className="font-medium">{skill.name}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      skill.level === "Expert"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : skill.level === "Advanced"
                        ? "bg-cyan-500/15 text-cyan-400"
                        : "bg-slate-500/15 text-slate-400"
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

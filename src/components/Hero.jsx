import { MapPin, Mail, ChevronRight, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

// 1. HERO & ABOUT SECTION
export default function Hero({ darkMode, scrollToSection }) {
  return (
    <section id="about" className="pt-12 sm:pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Intro Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border ${
              darkMode
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{PORTFOLIO_DATA.personal.availability}</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Hi, I’m{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                {PORTFOLIO_DATA.personal.name}
              </span>
            </h1>
            <p
              className={`text-xl sm:text-2xl font-semibold ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {PORTFOLIO_DATA.personal.role} &bull; Cloud ETL &amp; BI Specialist
            </p>
          </div>

          {/* Location Pill */}
          <div
            className={`flex items-center gap-2 text-sm ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{PORTFOLIO_DATA.personal.location}</span>
          </div>

          {/* Summary Paragraph */}
          <p
            className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
              darkMode ? "text-slate-300/90" : "text-slate-600"
            }`}
          >
            {PORTFOLIO_DATA.personal.summary}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-all"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${
                darkMode
                  ? "border-slate-700 bg-slate-900/70 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
                  : "border-slate-300 bg-white text-slate-800 hover:border-emerald-500 hover:text-emerald-700"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>

        {/* Right Visual Data Pipeline Card */}
        <div className="lg:col-span-5">
          <div
            className={`rounded-2xl border p-6 shadow-2xl relative overflow-hidden ${
              darkMode
                ? "bg-slate-900/80 border-slate-800 shadow-black/50"
                : "bg-white border-slate-200 shadow-slate-200/70"
            }`}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/60">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-mono text-slate-400">analytics_stack.config</span>
            </div>

            {/* Key Metrics / Core Competencies Grid */}
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border ${
                  darkMode
                    ? "bg-slate-950/70 border-slate-800/80"
                    : "bg-slate-50 border-slate-200/80"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                    Core Focus
                  </span>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="font-semibold text-sm">
                  SQL Optimization, Cloud ETL &amp; Distributed Processing
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className={`p-4 rounded-xl border ${
                    darkMode
                      ? "bg-slate-950/70 border-slate-800/80"
                      : "bg-slate-50 border-slate-200/80"
                  }`}
                >
                  <p className="text-2xl font-bold text-emerald-400">4+ Yrs</p>
                  <p className="text-xs text-slate-400 mt-1">Data &amp; Operations Experience</p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    darkMode
                      ? "bg-slate-950/70 border-slate-800/80"
                      : "bg-slate-50 border-slate-200/80"
                  }`}
                >
                  <p className="text-2xl font-bold text-cyan-400">AWS &amp; Spark</p>
                  <p className="text-xs text-slate-400 mt-1">Cloud &amp; Big Data Pipelines</p>
                </div>
              </div>

              {/* Mini Code Snippet Aesthetic */}
              <div
                className={`p-4 rounded-xl font-mono text-xs leading-relaxed overflow-x-auto ${
                  darkMode
                    ? "bg-slate-950 text-slate-300 border border-slate-800"
                    : "bg-slate-900 text-slate-200"
                }`}
              >
                <div className="text-emerald-400">-- Daily Insight Pipeline</div>
                <div>
                  <span className="text-cyan-400">SELECT</span> region,{" "}
                  <span className="text-amber-300">SUM</span>(revenue)
                </div>
                <div>
                  <span className="text-cyan-400">FROM</span> gold.analytics_mart
                </div>
                <div>
                  <span className="text-cyan-400">WHERE</span> status ={" "}
                  <span className="text-emerald-300">'VERIFIED'</span>
                </div>
                <div>
                  <span className="text-cyan-400">GROUP BY</span> 1{" "}
                  <span className="text-cyan-400">ORDER BY</span> 2{" "}
                  <span className="text-cyan-400">DESC</span>;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Sun, Moon, Menu, X, Share2 } from "lucide-react";
import { PORTFOLIO_DATA, NAV_LINKS } from "../data/portfolioData";

// STICKY TOP NAVIGATION BAR
export default function Header({
  darkMode,
  setDarkMode,
  mobileMenuOpen,
  setMobileMenuOpen,
  activeSection,
  scrollToSection,
  handleSharePortfolio
}) {
  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
        darkMode ? "bg-slate-950/80 border-slate-800/80" : "bg-white/85 border-slate-200/80"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => scrollToSection("about")}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold text-base shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            MD
          </div>
          <div className="text-left">
            <span className="font-bold tracking-tight text-base block leading-none">
              {PORTFOLIO_DATA.personal.name}
            </span>
            <span className="text-[11px] font-mono text-emerald-500 tracking-wider uppercase">
              Data Analyst
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? darkMode
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-emerald-50 text-emerald-700"
                    : darkMode
                    ? "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleSharePortfolio}
            title="Copy Public Portfolio Link"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
              darkMode
                ? "border-slate-800 bg-slate-900/80 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500/50 hover:text-emerald-700"
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
            className={`p-2.5 rounded-lg border transition-colors ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800"
                : "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className={`md:hidden p-2.5 rounded-lg border ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-slate-200"
                : "border-slate-200 bg-slate-100 text-slate-800"
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 pt-2 pb-4 space-y-1 ${
            darkMode ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === link.id
                  ? "bg-emerald-500/15 text-emerald-400"
                  : darkMode
                  ? "text-slate-300 hover:bg-slate-900"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-800/40">
            <button
              onClick={handleSharePortfolio}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-emerald-500/15 text-emerald-400"
            >
              <Share2 className="w-4 h-4" />
              Copy Public Portfolio Link
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

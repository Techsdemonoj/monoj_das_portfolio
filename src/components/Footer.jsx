import { PORTFOLIO_DATA } from "../data/portfolioData";

// FOOTER
export default function Footer({ darkMode }) {
  return (
    <footer
      className={`border-t py-8 text-center text-xs ${
        darkMode
          ? "border-slate-800/80 bg-slate-950 text-slate-400"
          : "border-slate-200 bg-white text-slate-500"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>
          &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name} &bull; Data Analyst
          Portfolio
        </p>
        <p className="font-mono text-[11px]">
          Built with React &amp; Tailwind CSS &bull; Kolkata, West Bengal, India
        </p>
      </div>
    </footer>
  );
}

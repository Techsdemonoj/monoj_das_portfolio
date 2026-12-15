// Subtle Ambient Background Grid & Glow
export default function Background({ darkMode }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div
        className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
          darkMode ? "bg-emerald-500" : "bg-emerald-300"
        }`}
      />
      <div
        className={`absolute top-1/3 -left-40 w-96 h-96 rounded-full blur-3xl opacity-15 ${
          darkMode ? "bg-cyan-500" : "bg-cyan-300"
        }`}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(${darkMode ? "#34d399" : "#0f172a"} 1px, transparent 1px)`,
          backgroundSize: "28px 28px"
        }}
      />
    </div>
  );
}

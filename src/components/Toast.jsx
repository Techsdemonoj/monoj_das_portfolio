import { Check } from "lucide-react";

// Floating Notification Toast
export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border border-emerald-500/30 bg-slate-900 text-emerald-300 text-sm font-medium animate-bounce">
      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

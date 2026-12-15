import { useState } from "react";
import { Mail, MapPin, Copy, Check, ExternalLink, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

// 6. CONTACT & PUBLIC SHARING SECTION
export default function Contact({ darkMode, copiedField, handleCopy, showToast }) {
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Handle contact form submission
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      showToast("Please fill in all fields before sending.");
      return;
    }
    setFormSubmitted(true);
    showToast("Thank you! Your message has been prepared.");
    setTimeout(() => {
      setContactForm({ name: "", email: "", message: "" });
      setFormSubmitted(false);
    }, 4000);
  };

  const cardClass = `p-4 rounded-xl border flex items-center justify-between gap-3 ${
    darkMode ? "bg-slate-900/70 border-slate-800" : "bg-white border-slate-200 shadow-sm"
  }`;
  const copyBtnClass = `p-2 rounded-lg border text-xs font-medium shrink-0 transition-colors ${
    darkMode
      ? "border-slate-700 hover:bg-slate-800 text-slate-300"
      : "border-slate-200 hover:bg-slate-100 text-slate-700"
  }`;
  const inputClass = `w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all ${
    darkMode
      ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-600"
      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
  }`;

  return (
    <section id="contact" className="scroll-mt-24 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest mb-2">
          <Mail className="w-4 h-4" />
          <span>Let’s Connect</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Get In Touch</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Contact Details & Quick Copy */}
        <div className="lg:col-span-5 space-y-4">
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Interested in discussing data analytics roles, SQL &amp; cloud ETL architecture, or
            collaborative data engineering projects? Feel free to reach out directly or connect
            via professional networks.
          </p>

          {/* Copyable Location Card */}
          <div className={cardClass}>
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="text-xs text-slate-400">Location</div>
                <div className="text-sm font-semibold truncate">
                  {PORTFOLIO_DATA.personal.location}
                </div>
              </div>
            </div>
            <button
              onClick={() => handleCopy(PORTFOLIO_DATA.personal.location, "Location")}
              className={copyBtnClass}
              title="Copy location"
            >
              {copiedField === "Location" ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Copyable Email Card */}
          <div className={cardClass}>
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="text-xs text-slate-400">Email Address</div>
                <div className="text-sm font-semibold truncate">
                  {PORTFOLIO_DATA.personal.email}
                </div>
              </div>
            </div>
            <button
              onClick={() => handleCopy(PORTFOLIO_DATA.personal.email, "Email")}
              className={copyBtnClass}
              title="Copy email"
            >
              {copiedField === "Email" ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Social Links (Customizable Placeholders) */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-all ${
                darkMode
                  ? "bg-slate-900 border-slate-800 hover:border-emerald-500/50 text-slate-200"
                  : "bg-white border-slate-200 hover:border-emerald-500 text-slate-800 shadow-sm"
              }`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>

            <a
              href={PORTFOLIO_DATA.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-all ${
                darkMode
                  ? "bg-slate-900 border-slate-800 hover:border-cyan-500/50 text-slate-200"
                  : "bg-white border-slate-200 hover:border-cyan-500 text-slate-800 shadow-sm"
              }`}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Right Interactive Message Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleContactSubmit}
            className={`rounded-2xl border p-6 sm:p-8 space-y-5 ${
              darkMode ? "bg-slate-900/70 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Recruiter / Collaborator Name"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Your Email
                </label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Hello Monoj, I came across your portfolio and would like to connect regarding..."
                className={`${inputClass} py-3 resize-none`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              {formSubmitted ? (
                <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400">
                  <Check className="w-4 h-4" />
                  <span>Message ready! Thank you for reaching out.</span>
                </div>
              ) : (
                <span className="text-xs text-slate-400">Typically responds within 24 hours</span>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-all ml-auto"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

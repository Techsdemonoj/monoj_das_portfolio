import { useState } from "react";

import { NAV_LINKS } from "./data/portfolioData";
import useToast from "./hooks/useToast";
import useCopy from "./hooks/useCopy";
import useActiveSection from "./hooks/useActiveSection";

import Background from "./components/Background";
import Toast from "./components/Toast";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const { toastMessage, showToast } = useToast();
  const { copiedField, handleCopy } = useCopy(showToast);
  const activeSection = useActiveSection(NAV_LINKS.map((l) => l.id));

  // Share portfolio URL helper
  const handleSharePortfolio = () => handleCopy(window.location.href, "Portfolio link");

  // Smooth scroll handler
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      <Background darkMode={darkMode} />
      <Toast message={toastMessage} />

      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        handleSharePortfolio={handleSharePortfolio}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-24">
        <Hero darkMode={darkMode} scrollToSection={scrollToSection} />
        <Experience darkMode={darkMode} />
        <Projects darkMode={darkMode} onSelectProject={setSelectedProject} />
        <Skills darkMode={darkMode} />
        <Education darkMode={darkMode} />
        <Contact
          darkMode={darkMode}
          copiedField={copiedField}
          handleCopy={handleCopy}
          showToast={showToast}
        />
      </main>

      <Footer darkMode={darkMode} />

      <ProjectModal
        darkMode={darkMode}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

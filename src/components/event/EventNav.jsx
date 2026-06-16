import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function EventNav({ sections }) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      const offset = 160;
      let current = sections[0]?.id || "";

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (sections.length <= 1) return null;

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-[#0f323f]/10">
        <motion.div
          className="h-full bg-gradient-to-r from-[#0f323f] to-[#1a6b84]"
          style={{ width: `${scrollProgress}%` }}
          layout={false}
        />
      </div>

      {/* Sticky nav */}
      <nav
        className="sticky top-[64px] z-40 border-b border-white/30 bg-white/70 backdrop-blur-xl shadow-sm"
        aria-label="Event sections"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className={`relative shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? "text-[#0f323f]"
                    : "text-[#0f323f]/55 hover:text-[#0f323f]/80"
                }`}
              >
                {activeSection === section.id && (
                  <motion.div
                    layoutId="event-nav-indicator"
                    className="absolute inset-0 rounded-xl bg-[#0f323f]/8"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

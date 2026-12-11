"use client";

import { useEffect, useState } from "react";
import { ArrowUp, BookOpen, FileText, Grid, Layers, User } from "lucide-react";
import { useSmoothScroll } from "@/components/core/SmoothScroll";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const DOCK_ITEMS = [
  { id: 0 as const, label: "Vol.01", Icon: BookOpen },
  { id: "#persona", label: "Persona", Icon: User },
  { id: "#works", label: "Works", Icon: Layers },
  { id: "#arsenal", label: "Arsenal", Icon: Grid },
];

export default function FloatingDock() {
  const { scrollTo } = useSmoothScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const syncVisibility = () => {
      const scrolledFromStart = window.scrollY > 40;
      const bookOpened =
        document.documentElement.dataset.bookOpened === "true";
      setIsVisible(scrolledFromStart && bookOpened);
    };

    const onBookOpenChange = (e: Event) => {
      const opened = Boolean((e as CustomEvent<boolean>).detail);
      setIsVisible(opened && window.scrollY > 40);
    };

    syncVisibility();
    window.addEventListener("book-open-change", onBookOpenChange);
    window.addEventListener("scroll", syncVisibility, { passive: true });
    return () => {
      window.removeEventListener("book-open-change", onBookOpenChange);
      window.removeEventListener("scroll", syncVisibility);
    };
  }, []);

  return (
    <>
      {/* Mobile Scroll-to-Top Up Button (Positioned cleanly above the dock) */}
      <button
        type="button"
        aria-label="Scroll back to top"
        tabIndex={isVisible ? 0 : -1}
        onClick={() => scrollTo(0)}
        className={`fixed right-4 bottom-20 z-50 flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF]/95 text-[#111315] shadow-[0_10px_24px_-6px_rgba(17,19,21,0.28)] backdrop-blur-md transition-all duration-300 ease-out active:scale-95 lg:hidden ${
          isVisible
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      {/* Bottom Floating Navigation Dock (Hidden at start until scrolled & book opens) */}
      <nav
        aria-label="Primary volume navigation"
        aria-hidden={!isVisible}
        className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 px-3 transition-all duration-300 ease-out ${
          isVisible
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-8 opacity-0"
        }`}
      >
        <div className="flex items-center gap-1 rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF]/92 px-2 py-1.5 shadow-[0_12px_32px_-8px_rgba(17,19,21,0.2)] backdrop-blur-md sm:gap-1.5 sm:px-2.5">
          {DOCK_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={label}
              type="button"
              tabIndex={isVisible ? 0 : -1}
              onClick={() => scrollTo(id)}
              className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[11px] font-medium tracking-wide text-[#111315] transition-colors duration-150 hover:bg-[#111315] hover:text-[#FAF9F6]"
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}

          <span
            aria-hidden="true"
            className="mx-0.5 h-4 w-[1px] bg-[#111315]/20"
          />

          <a
            href={PORTFOLIO_DATA.persona.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isVisible ? 0 : -1}
            className="flex items-center gap-1.5 rounded-full border border-[#111315] bg-[#111315] px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-wide text-[#FAF9F6] transition-transform duration-150 hover:-translate-y-0.5"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span>Resume</span>
          </a>
        </div>
      </nav>
    </>
  );
}

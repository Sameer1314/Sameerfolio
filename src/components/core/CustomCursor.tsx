"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, [role='button'], label, [tabindex]:not([tabindex='-1']), [data-book-interactive='true'], [data-cursor-interactive='true']";

const cursorStyles = `
  .custom-cursor-outer-pos,
  .custom-cursor-inner {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 99999;
    pointer-events: none;
    opacity: 0;
  }

  .custom-cursor-ring {
    position: relative;
    width: 34px;
    height: 34px;
    border: 1.5px solid #111315;
    border-radius: 50%;
    box-shadow: 0 2px 8px rgba(17, 19, 21, 0.14);
    transform: translateZ(0) scale(1);
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .custom-cursor-ring::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: rgba(17, 19, 21, 0.06);
    opacity: 0;
    transition: opacity 180ms ease;
  }

  .custom-cursor-outer-pos.is-hovering .custom-cursor-ring {
    transform: translateZ(0) scale(1.41);
  }

  .custom-cursor-outer-pos.is-hovering .custom-cursor-ring::before {
    opacity: 1;
  }

  .custom-cursor-outer-pos.is-clicked .custom-cursor-ring {
    transform: translateZ(0) scale(0.76);
  }

  .custom-cursor-inner {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #111315;
  }

  @media (hover: none), (pointer: coarse) {
    *, *::before, *::after { cursor: auto !important; }
    a, button, input, textarea, select, [role='button'], label,
    [tabindex]:not([tabindex='-1']) { cursor: pointer !important; }
    .custom-cursor-outer-pos, .custom-cursor-inner { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .custom-cursor-ring,
    .custom-cursor-ring::before {
      transition: none;
    }
  }
`;

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");

    const syncPointerMode = () => {
      setEnabled(fineQuery.matches && !coarseQuery.matches);
    };

    syncPointerMode();
    fineQuery.addEventListener("change", syncPointerMode);
    coarseQuery.addEventListener("change", syncPointerMode);

    return () => {
      fineQuery.removeEventListener("change", syncPointerMode);
      coarseQuery.removeEventListener("change", syncPointerMode);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const outerEl = outerRef.current;
    const innerEl = innerRef.current;
    if (!outerEl || !innerEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let hasRevealed = false;
    let idleTimer: number | null = null;

    const setActiveWillChange = (active: boolean) => {
      const value = active ? "transform" : "auto";
      outerEl.style.willChange = value;
      innerEl.style.willChange = value;
    };

    const scheduleIdleClear = () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setActiveWillChange(false);
      }, 900);
    };

    const ctx = gsap.context(() => {
      gsap.set([outerEl, innerEl], {
        xPercent: -50,
        yPercent: -50,
        force3D: true,
      });
    });

    const outerDuration = prefersReducedMotion ? 0.01 : 0.18;
    const innerDuration = prefersReducedMotion ? 0.01 : 0.04;

    const outerXTo = gsap.quickTo(outerEl, "x", {
      duration: outerDuration,
      ease: "power3.out",
    });
    const outerYTo = gsap.quickTo(outerEl, "y", {
      duration: outerDuration,
      ease: "power3.out",
    });
    const innerXTo = gsap.quickTo(innerEl, "x", {
      duration: innerDuration,
      ease: "power3.out",
    });
    const innerYTo = gsap.quickTo(innerEl, "y", {
      duration: innerDuration,
      ease: "power3.out",
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      setActiveWillChange(true);
      scheduleIdleClear();

      if (!hasRevealed) {
        hasRevealed = true;
        gsap.set([outerEl, innerEl], { x: event.clientX, y: event.clientY });
        gsap.to([outerEl, innerEl], {
          opacity: 1,
          duration: prefersReducedMotion ? 0 : 0.14,
          ease: "power2.out",
          overwrite: "auto",
        });
        return;
      }

      outerXTo(event.clientX);
      outerYTo(event.clientY);
      innerXTo(event.clientX);
      innerYTo(event.clientY);
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      outerEl.classList.toggle(
        "is-hovering",
        Boolean(target.closest(INTERACTIVE_SELECTOR))
      );
    };

    const handlePointerDown = () => {
      outerEl.classList.add("is-clicked");
    };

    const handlePointerUp = () => {
      outerEl.classList.remove("is-clicked");
    };

    const handlePointerLeave = () => {
      hasRevealed = false;
      setActiveWillChange(false);
      gsap.to([outerEl, innerEl], {
        opacity: 0,
        duration: prefersReducedMotion ? 0 : 0.12,
        overwrite: "auto",
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });

    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointerleave", handlePointerLeave);
      setActiveWillChange(false);
      ctx.revert();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <style>{cursorStyles}</style>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="custom-cursor-outer-pos"
      >
        <div className="custom-cursor-ring" />
      </div>
      <div
        ref={innerRef}
        aria-hidden="true"
        className="custom-cursor-inner"
      />
    </>
  );
}

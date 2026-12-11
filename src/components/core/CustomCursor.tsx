"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, [role='button'], label, [tabindex]:not([tabindex='-1']), [data-book-interactive='true'], [data-cursor-interactive='true']";

const cursorStyles = `
  .custom-cursor-outer,
  .custom-cursor-inner {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 99999;
    pointer-events: none;
    opacity: 0;
    will-change: transform;
  }

  .custom-cursor-outer {
    width: 34px;
    height: 34px;
    border: 1.5px solid #111315;
    border-radius: 50%;
    box-shadow: 0 2px 8px rgba(17, 19, 21, 0.14);
    transition: width 180ms ease, height 180ms ease, background-color 180ms ease,
      border-color 180ms ease, opacity 120ms ease;
  }

  .custom-cursor-outer.is-hovering {
    width: 48px;
    height: 48px;
    border-color: #111315;
    background: rgba(17, 19, 21, 0.06);
  }

  .custom-cursor-outer.is-clicked {
    width: 26px;
    height: 26px;
  }

  .custom-cursor-inner {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #111315;
    transition: opacity 120ms ease;
  }

  @media (hover: none), (pointer: coarse) {
    *, *::before, *::after { cursor: auto !important; }
    a, button, input, textarea, select, [role='button'], label,
    [tabindex]:not([tabindex='-1']) { cursor: pointer !important; }
    .custom-cursor-outer, .custom-cursor-inner { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .custom-cursor-outer, .custom-cursor-inner { transition: none; }
  }
`;

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const latestPositionRef = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncPointerMode = () => setEnabled(mediaQuery.matches);
    syncPointerMode();
    mediaQuery.addEventListener("change", syncPointerMode);
    return () => mediaQuery.removeEventListener("change", syncPointerMode);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const moveCursor = (event: PointerEvent) => {
      latestPositionRef.current = { x: event.clientX, y: event.clientY };
      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        const { x, y } = latestPositionRef.current;
        const transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        if (outerRef.current) outerRef.current.style.transform = transform;
        if (innerRef.current) innerRef.current.style.transform = transform;
        frameRef.current = null;
      });
    };

    const updateHover = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      setIsHovering(Boolean(target.closest(INTERACTIVE_SELECTOR)));
    };

    const handlePointerDown = () => setIsClicked(true);
    const handlePointerUp = () => setIsClicked(false);

    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.addEventListener("pointerover", updateHover, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", updateHover);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      if (frameRef.current !== null)
        window.cancelAnimationFrame(frameRef.current);
    };
  }, [enabled]);

  return (
    <>
      <style>{cursorStyles}</style>
      <div
        ref={outerRef}
        aria-hidden="true"
        className={`custom-cursor-outer${isHovering ? " is-hovering" : ""}${isClicked ? " is-clicked" : ""}`}
        style={{ opacity: enabled ? 1 : 0 }}
      />
      <div
        ref={innerRef}
        aria-hidden="true"
        className="custom-cursor-inner"
        style={{ opacity: enabled ? 1 : 0 }}
      />
    </>
  );
}

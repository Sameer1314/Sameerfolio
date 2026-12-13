"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollOptions {
  offset?: number;
  duration?: number;
  easing?: (t: number) => number;
}

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    offsetOrOptions?: number | SmoothScrollOptions
  ) => void;
}

// Smooth, symmetric ease-in-out curve for gentle acceleration and feather-soft settle
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      setIsReady(true);
      return;
    }

    // Rule 1: Silky desktop + mobile touch inertia synced to GSAP ticker
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onLoadRefresh = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onLoadRefresh);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      setIsReady(true);
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", onLoadRefresh);
      gsap.ticker.remove(onTick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (
    target: string | number | HTMLElement,
    offsetOrOptions: number | SmoothScrollOptions = 0
  ) => {
    const options: SmoothScrollOptions =
      typeof offsetOrOptions === "number"
        ? { offset: offsetOrOptions }
        : offsetOrOptions;
    const offset = options.offset ?? 0;
    const resolvedTarget = target === "#book-hero" ? 0 : target;

    if (lenisRef.current) {
      const distance =
        typeof resolvedTarget === "number"
          ? Math.abs(window.scrollY - (resolvedTarget + offset))
          : 1600;

      // Returning to cover (y = 0) gets a longer, softly cushioned glide so the 3D book folds shut smoothly
      const defaultDuration =
        resolvedTarget === 0
          ? Math.min(2.6, Math.max(1.35, 1.05 + distance / 2200))
          : 1.25;

      lenisRef.current.scrollTo(resolvedTarget, {
        offset,
        duration: options.duration ?? defaultDuration,
        easing: options.easing ?? easeInOutCubic,
      });
      return;
    }

    if (typeof resolvedTarget === "string") {
      const el = document.querySelector(resolvedTarget);
      el?.scrollIntoView({ behavior: "smooth" });
    } else if (typeof resolvedTarget === "number") {
      window.scrollTo({ top: resolvedTarget + offset, behavior: "smooth" });
    } else {
      resolvedTarget.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      <div data-lenis-ready={isReady ? "true" : "false"}>{children}</div>
    </SmoothScrollContext.Provider>
  );
}

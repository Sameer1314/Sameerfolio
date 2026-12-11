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

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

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

    // Rule 1: Silky desktop + mobile touch inertia
    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: true,
      syncTouchLerp: 0.09,
      touchMultiplier: 1.25,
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
    offset: number = 0
  ) => {
    const resolvedTarget = target === "#book-hero" ? 0 : target;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(resolvedTarget, {
        offset,
        duration: 1.15,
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

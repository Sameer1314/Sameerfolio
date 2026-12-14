"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { MangaSpreadPanel, PORTFOLIO_DATA } from "@/data/portfolioData";
import MangaArtwork from "@/components/core/MangaArtwork";

function setBookOpenedState(opened: boolean) {
  const nextVal = opened ? "true" : "false";
  if (document.documentElement.dataset.bookOpened === nextVal) return;
  document.documentElement.dataset.bookOpened = nextVal;
  window.dispatchEvent(new CustomEvent("book-open-change", { detail: opened }));
}

function SpreadPanelCard({
  panel,
  hasAsset,
  priority = false,
  stacked = false,
}: {
  panel: MangaSpreadPanel;
  hasAsset: boolean;
  priority?: boolean;
  stacked?: boolean;
}) {
  if (stacked) {
    return (
      <div className="flex flex-col overflow-hidden border-[1.5px] border-[#111315] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#111315] bg-[#FAF9F6] px-3 py-1.5">
          <span className="font-mono-tech text-[10px] font-bold tracking-widest text-[#111315]">
            {panel.panelCode}
          </span>
          <span className="font-jp text-[10px] font-bold text-[#5A626A]">
            {panel.jpSfx}
          </span>
        </div>

        <div
          className={`relative w-full overflow-hidden bg-[#FFFFFF] ${
            panel.containImage ? "aspect-[16/9] p-3" : "aspect-[16/10]"
          }`}
        >
          <MangaArtwork
            src={panel.image}
            alt={panel.caption}
            variant={panel.id as "lp-1" | "lp-2" | "rp-1" | "rp-2"}
            hasAsset={hasAsset}
            containImage={Boolean(panel.containImage)}
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes="(max-width: 1023px) 92vw, 50vw"
          />
        </div>

        <div className="border-t border-[#111315] bg-[#FAF9F6]/70 px-3 py-2.5">
          <p className="font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-[#5A626A]">
            {panel.caption}
          </p>
          <p className="font-sans-editorial mt-1 text-xs font-bold leading-relaxed text-[#111315]">
            &ldquo;{panel.dialogue}&rdquo;
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="manga-3d-panel flex min-h-0 flex-1 flex-col overflow-hidden border-[1.5px] border-[#111315] bg-[#FFFFFF]">
      <div className="flex shrink-0 items-center justify-between border-b border-[#111315] bg-[#FAF9F6] px-2.5 py-1">
        <span className="font-mono-tech text-[9px] font-bold tracking-widest text-[#111315]">
          {panel.panelCode}
        </span>
        <span className="font-jp text-[10px] font-bold text-[#5A626A]">
          {panel.jpSfx}
        </span>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden bg-[#FFFFFF]">
        <MangaArtwork
          src={panel.image}
          alt={panel.caption}
          variant={panel.id as "lp-1" | "lp-2" | "rp-1" | "rp-2"}
          hasAsset={hasAsset}
          containImage={Boolean(panel.containImage)}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes="(max-width: 768px) 90vw, 50vw"
          className={panel.containImage ? "pb-9" : ""}
        />
        <div className="absolute right-2 bottom-2 left-2 max-w-[92%] border border-[#111315] bg-[#FFFFFF]/95 px-2 py-1">
          <p className="font-sans-editorial line-clamp-2 text-[10px] font-bold leading-snug text-[#111315]">
            &ldquo;{panel.dialogue}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable 3D Book Thickness Faces (Spine, Stacked Paper Edges & Back Board)
 */
function PhysicalBookEdges({
  thickness = 24,
  jpSubtitle,
}: {
  thickness?: number;
  jpSubtitle: string;
}) {
  return (
    <>
      {/* Back Hardcover Board with crisp lightweight offset border/shadow */}
      <div
        aria-hidden="true"
        style={{
          transform: `translateZ(-${thickness}px)`,
        }}
        className="pointer-events-none absolute inset-0 border-[1.5px] border-[#111315] bg-[#1E2024] shadow-[10px_14px_0px_rgba(17,19,21,0.14)]"
      />

      {/* Left Bound Spine Face */}
      <div
        aria-hidden="true"
        style={{
          width: `${thickness}px`,
          transformOrigin: "left center",
          transform: "rotateY(90deg)",
        }}
        className="pointer-events-none absolute inset-y-0 left-0 flex flex-col items-center justify-between border-y border-l border-[#111315] bg-[#1A1C20] py-6 text-[#FAF9F6]"
      >
        <span className="font-mono-tech text-[8px] tracking-widest opacity-80">
          01
        </span>
        <span className="jp-vertical font-jp text-[10px] font-bold tracking-[0.3em] opacity-90">
          {jpSubtitle}
        </span>
        <span className="font-mono-tech text-[7px] tracking-widest opacity-70">
          +
        </span>
      </div>

      {/* Right Page-Edge Stack */}
      <div
        aria-hidden="true"
        style={{
          width: `${thickness}px`,
          transformOrigin: "right center",
          transform: "rotateY(-90deg)",
        }}
        className="book-edge-right pointer-events-none absolute top-[2px] right-0 bottom-[2px] border-y border-r border-[#111315]/45"
      />

      {/* Top Page-Edge Stack */}
      <div
        aria-hidden="true"
        style={{
          height: `${thickness}px`,
          transformOrigin: "top center",
          transform: "rotateX(-90deg)",
        }}
        className="book-edge-top pointer-events-none absolute top-0 right-[2px] left-[2px] border-x border-t border-[#111315]/45"
      />

      {/* Bottom Page-Edge Stack */}
      <div
        aria-hidden="true"
        style={{
          height: `${thickness}px`,
          transformOrigin: "bottom center",
          transform: "rotateX(90deg)",
        }}
        className="book-edge-bottom pointer-events-none absolute right-[2px] bottom-0 left-[2px] border-x border-b border-[#111315]/45"
      />
    </>
  );
}

export default function MangaBookHero({
  availableAssets = {},
}: {
  availableAssets?: Record<string, boolean>;
}) {
  const { bookCover, openSpread } = PORTFOLIO_DATA;

  const stageRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const bgStageRef = useRef<HTMLDivElement>(null);
  const spreadZoomRef = useRef<HTMLDivElement>(null);
  const bookTiltRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const coverHingeRef = useRef<HTMLDivElement>(null);
  const rightPageRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  // Mobile 2D Cover & Stacked Spread Refs
  const mobileHeroRef = useRef<HTMLDivElement>(null);
  const mobileBgRef = useRef<HTMLDivElement>(null);
  const mobileBookRef = useRef<HTMLDivElement>(null);
  const mobileCoverCardRef = useRef<HTMLDivElement>(null);
  const mobileUnderPageRef = useRef<HTMLDivElement>(null);
  const mobileHintRef = useRef<HTMLDivElement>(null);
  const mobileSpreadRef = useRef<HTMLDivElement>(null);

  // Desktop 3D interactive tilt & drag state
  const scrollProgressRef = useRef(0);
  const desktopTiltToRef = useRef<{
    xTo: gsap.QuickToFunc;
    yTo: gsap.QuickToFunc;
  } | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
  });

  const [coverImgFailed, setCoverImgFailed] = useState(false);
  const [bgVideoFailed, setBgVideoFailed] = useState(false);
  const [activeVideoViewport, setActiveVideoViewport] = useState<
    "desktop" | "mobile" | null
  >(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    let rafId = 0;

    const syncViewport = () => {
      setActiveVideoViewport(mq.matches ? "desktop" : "mobile");
    };

    // Defer background video source attachment by one paint frame so the cover artwork claims priority bandwidth
    rafId = window.requestAnimationFrame(syncViewport);
    mq.addEventListener("change", syncViewport);

    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", syncViewport);
    };
  }, []);

  const hasCoverPng = availableAssets[bookCover.coverArtwork] ?? true;
  const hasStageVideo = availableAssets[bookCover.stageBackground] ?? true;
  const hasStagePoster =
    availableAssets[bookCover.stageBackgroundPoster] ?? true;

  const setDesktopWillChange = (active: boolean) => {
    const value = active ? "transform" : "auto";
    if (bgStageRef.current) bgStageRef.current.style.willChange = value;
    if (spreadZoomRef.current) spreadZoomRef.current.style.willChange = value;
    if (bookTiltRef.current) bookTiltRef.current.style.willChange = value;
    if (bookRef.current) bookRef.current.style.willChange = value;
    if (coverHingeRef.current) coverHingeRef.current.style.willChange = value;
  };

  const setMobileWillChange = (active: boolean) => {
    const value = active ? "transform, opacity" : "auto";
    if (mobileBgRef.current) mobileBgRef.current.style.willChange = value;
    if (mobileBookRef.current) mobileBookRef.current.style.willChange = value;
    if (mobileCoverCardRef.current) {
      mobileCoverCardRef.current.style.willChange = value;
    }
    if (mobileUnderPageRef.current) {
      mobileUnderPageRef.current.style.willChange = value;
    }
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    setBookOpenedState(false);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setBookOpenedState(true);
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): Pinned 100vh 3D Book Opening -> Zoom into Editorial Portfolio
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          gsap.set(coverHingeRef.current, { rotateY: 0, z: 3, force3D: true });
          gsap.set(rightPageRef.current, { opacity: 0, z: 0 });
          gsap.set(bookTiltRef.current, {
            rotateX: 0,
            rotateY: 0,
            force3D: true,
          });
          gsap.set(bookRef.current, {
            x: 0,
            rotateY: -18,
            rotateX: 5,
            scale: 1,
            opacity: 1,
            force3D: true,
          });
          gsap.set(spreadZoomRef.current, { scale: 1, opacity: 1, force3D: true });

          if (bookTiltRef.current) {
            desktopTiltToRef.current = {
              xTo: gsap.quickTo(bookTiltRef.current, "rotateX", {
                duration: 0.5,
                ease: "power3.out",
              }),
              yTo: gsap.quickTo(bookTiltRef.current, "rotateY", {
                duration: 0.5,
                ease: "power3.out",
              }),
            };
          }

          setDesktopWillChange(true);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top top",
              end: "+=1800",
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
                if (self.progress > 0.03) {
                  desktopTiltToRef.current?.xTo(0);
                  desktopTiltToRef.current?.yTo(0);
                }
                setDesktopWillChange(self.progress < 0.999);
                // Hidden at start; reveals only once scrolled and cover is open
                setBookOpenedState(self.progress >= 0.44);
              },
              onLeave: () => setDesktopWillChange(false),
              onEnterBack: () => setDesktopWillChange(true),
            },
          });

          tl.to(
            hintRef.current,
            { opacity: 0, y: 10, duration: 0.2, ease: "sine.inOut" },
            0
          )
            .to(
              rightPageRef.current,
              { opacity: 1, duration: 0.06, ease: "none" },
              0.01
            )
            .to(
              coverHingeRef.current,
              {
                rotateY: -175,
                duration: 0.48,
                ease: "sine.inOut",
                force3D: true,
              },
              0
            )
            .to(
              bookRef.current,
              {
                x: () => (bookRef.current?.offsetWidth ?? 540) / 2,
                rotateY: 0,
                rotateX: 0,
                duration: 0.48,
                ease: "sine.inOut",
                force3D: true,
              },
              0
            )
            .to(
              spreadZoomRef.current,
              {
                scale: 1.35,
                opacity: 0,
                duration: 0.64,
                ease: "sine.inOut",
                force3D: true,
              },
              0.36
            );

          if (bgStageRef.current) {
            tl.to(
              bgStageRef.current,
              {
                scale: 1.08,
                opacity: 0,
                duration: 0.64,
                ease: "sine.inOut",
                force3D: true,
              },
              0.36
            );
          }
        }, stageRef);

        return () => {
          ctx.revert();
          desktopTiltToRef.current = null;
          setDesktopWillChange(false);
        };
      }
    );

    // Mobile (< 1024px): Lightweight, battery-friendly 2D opacity/translate transitions
    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          gsap.set(mobileBookRef.current, {
            y: 0,
            scale: 1,
            opacity: 1,
            force3D: true,
          });
          gsap.set(mobileCoverCardRef.current, {
            y: 0,
            scale: 1,
            opacity: 1,
            force3D: true,
          });
          gsap.set(mobileUnderPageRef.current, {
            scale: 0.96,
            opacity: 0,
            force3D: true,
          });

          setMobileWillChange(true);

          const mobileTl = gsap.timeline({
            scrollTrigger: {
              trigger: mobileHeroRef.current,
              start: "top top",
              end: "+=680",
              scrub: 0.45,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
                setMobileWillChange(self.progress < 0.999);
                setBookOpenedState(self.progress >= 0.45);
              },
              onLeave: () => setMobileWillChange(false),
              onEnterBack: () => setMobileWillChange(true),
            },
          });

          mobileTl
            .to(
              mobileHintRef.current,
              { opacity: 0, y: 8, duration: 0.18, ease: "sine.inOut", force3D: true },
              0
            )
            .to(
              mobileCoverCardRef.current,
              {
                y: -24,
                scale: 1.04,
                opacity: 0,
                duration: 0.48,
                ease: "sine.inOut",
                force3D: true,
              },
              0
            )
            .to(
              mobileUnderPageRef.current,
              {
                scale: 1,
                opacity: 1,
                duration: 0.42,
                ease: "sine.out",
                force3D: true,
              },
              0.12
            )
            .to(
              mobileBookRef.current,
              {
                y: -16,
                scale: 1.08,
                opacity: 0,
                duration: 0.46,
                ease: "sine.inOut",
                force3D: true,
              },
              0.54
            );

          if (mobileBgRef.current) {
            mobileTl.to(
              mobileBgRef.current,
              {
                scale: 1.06,
                opacity: 0,
                duration: 0.46,
                ease: "sine.inOut",
                force3D: true,
              },
              0.54
            );
          }

          // Stacked Spread Panels 2D Entrance
          const mobileCards = gsap.utils.toArray<HTMLElement>(
            ".mobile-spread-card"
          );
          mobileCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 22, opacity: 0.65, force3D: true },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power2.out",
                force3D: true,
                clearProps: "transform,willChange",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
                onStart: () => {
                  card.style.willChange = "transform, opacity";
                },
              }
            );
          });
        }, stageRef);

        return () => {
          ctx.revert();
          setMobileWillChange(false);
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const clampAngle = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

  const handleDesktopStagePointerMove = (
    e: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (dragStateRef.current.active) return;
    if (scrollProgressRef.current > 0.08) return;
    const stageEl = desktopStageRef.current;
    const tiltTo = desktopTiltToRef.current;
    if (!stageEl || !tiltTo) return;

    setDesktopWillChange(true);
    const rect = stageEl.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const damp = Math.max(0, 1 - scrollProgressRef.current / 0.08);

    tiltTo.yTo(clampAngle(nx * 14 * damp, -14, 14));
    tiltTo.xTo(clampAngle(-ny * 10 * damp, -10, 10));
  };

  const handleDesktopStagePointerLeave = () => {
    if (dragStateRef.current.active) return;
    desktopTiltToRef.current?.xTo(0);
    desktopTiltToRef.current?.yTo(0);
  };

  const handleBookPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (scrollProgressRef.current > 0.08) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    setDesktopWillChange(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
    };
  };

  const handleBookPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    if (scrollProgressRef.current > 0.08) {
      dragStateRef.current = {
        active: false,
        pointerId: null,
        startX: 0,
        startY: 0,
      };
      desktopTiltToRef.current?.xTo(0);
      desktopTiltToRef.current?.yTo(0);
      return;
    }

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    desktopTiltToRef.current?.yTo(clampAngle(dx * 0.16, -28, 32));
    desktopTiltToRef.current?.xTo(clampAngle(-dy * 0.12, -22, 18));
  };

  const handleBookPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    dragStateRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
    };

    desktopTiltToRef.current?.xTo(0);
    desktopTiltToRef.current?.yTo(0);
  };

  return (
    <section
      id="book-hero"
      ref={stageRef}
      onDragStart={(e) => e.preventDefault()}
      className="no-select-drag relative w-full select-none bg-[#FAF9F6] text-[#111315]"
    >
      {/* ==================== DESKTOP 3D BOOK STAGE ==================== */}
      <div
        ref={desktopStageRef}
        onPointerMove={handleDesktopStagePointerMove}
        onPointerLeave={handleDesktopStagePointerLeave}
        className="book-stage relative hidden h-screen w-full items-center justify-center overflow-hidden bg-[#FAF9F6] lg:flex"
      >
        {/* Vol. 01 Exclusive Sword Graveyard Video Background */}
        {(hasStageVideo || hasStagePoster) && (
          <div
            ref={bgStageRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            {hasStageVideo && !bgVideoFailed && activeVideoViewport === "desktop" ? (
              <video
                src={bookCover.stageBackground}
                poster={
                  hasStagePoster ? bookCover.stageBackgroundPoster : undefined
                }
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                onError={() => setBgVideoFailed(true)}
                className="h-full w-full object-cover object-center opacity-90 motion-reduce:hidden"
              />
            ) : null}
            {hasStagePoster && (
              <Image
                src={bookCover.stageBackgroundPoster}
                alt=""
                width={1344}
                height={767}
                loading="lazy"
                sizes="100vw"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className={`h-full w-full object-cover object-center opacity-90 ${
                  hasStageVideo && !bgVideoFailed && activeVideoViewport === "desktop"
                    ? "hidden motion-reduce:block"
                    : "block"
                }`}
              />
            )}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(250,249,246,0.28) 0%, rgba(250,249,246,0.08) 38%, rgba(250,249,246,0.18) 78%, rgba(250,249,246,0.92) 100%)",
              }}
            />
          </div>
        )}

        {/* Subtle gallery corner registration marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 z-10 flex flex-col justify-between font-mono-tech text-[10px] tracking-[0.25em] text-[#111315]/75"
        >
          <div className="flex justify-between">
            <span>+ VOLUME 01</span>
            <span>{bookCover.topRightLabel}</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-jp text-lg font-bold tracking-[0.22em] text-[#111315] sm:text-xl">
              {bookCover.bottomLeftJp}
            </span>
            <span>3D EDITION +</span>
          </div>
        </div>

        {/* Zoomable Real 3D Hardbound Book Assembly (Bigger 4:5 Volume) */}
        <div
          ref={spreadZoomRef}
          className="preserve-3d relative z-20 flex items-center justify-center"
        >
          <div
            ref={bookTiltRef}
            data-book-interactive="true"
            onPointerDown={handleBookPointerDown}
            onPointerMove={handleBookPointerMove}
            onPointerUp={handleBookPointerEnd}
            onPointerCancel={handleBookPointerEnd}
            className="preserve-3d relative"
          >
            <div
              ref={bookRef}
              className="preserve-3d relative aspect-[4/5] w-[min(45vw,calc(min(84vh,740px)*0.8))]"
            >
              <PhysicalBookEdges thickness={28} jpSubtitle={bookCover.jpSubtitle} />

            {/* Base Right Open Manga Page (Hidden at 0% scroll so Scene 3/4 never bleeds) */}
            <div
              ref={rightPageRef}
              className="manga-3d-panel absolute inset-0 z-0 flex flex-col justify-between overflow-hidden border-[1.5px] border-[#111315] bg-[#FFFFFF] p-4"
            >
              <div className="spine-crease-right pointer-events-none absolute inset-y-0 left-0 w-10" />

              <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#111315]/20 pb-2 font-mono-tech text-[10px] tracking-widest text-[#5A626A]">
                <span>{bookCover.mainTitle}</span>
                <span>PAGE {openSpread.rightPageNumber}</span>
              </div>

              <div className="relative z-10 my-2.5 flex min-h-0 flex-1 flex-col gap-2.5">
                {openSpread.rightPanels.map((panel) => (
                  <SpreadPanelCard
                    key={panel.id}
                    panel={panel}
                    hasAsset={Boolean(availableAssets[panel.image])}
                  />
                ))}
              </div>

              <div className="relative z-10 flex shrink-0 items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#5A626A]">
                <span>+ × +</span>
                <span>CONTINUE SCROLLING ↓</span>
              </div>
            </div>

            {/* Hinged 3D Front Cover Wing */}
            <div
              ref={coverHingeRef}
              className="preserve-3d absolute inset-0 z-20 origin-left"
            >
              {/* FRONT FACE OF COVER */}
              <div className="manga-3d-panel absolute inset-0 z-10 overflow-hidden border-[1.5px] border-[#111315] bg-[#FAF9F6]">
                <h1 className="sr-only">
                  {bookCover.mainTitle} — {bookCover.jpSubtitle}
                </h1>

                {/* Physical Hardbound Spine Curve & Pressed Hinge Groove */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 bg-gradient-to-r from-[#111315]/28 via-[#111315]/8 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3.5 z-20 w-[3px] border-l border-[#111315]/35 bg-gradient-to-r from-black/15 to-white/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[2px] bg-gradient-to-l from-black/15 to-transparent"
                />

                {hasCoverPng && !coverImgFailed ? (
                  <Image
                    src={bookCover.coverArtwork}
                    alt={`${bookCover.mainTitle} (${bookCover.jpSubtitle}) manga cover`}
                    width={1817}
                    height={2272}
                    priority={true}
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 768px) 90vw, 50vw"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    onError={() => setCoverImgFailed(true)}
                    className="h-full w-full select-none object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <div className="text-center">
                      <div className="font-display text-3xl font-extrabold">
                        {bookCover.mainTitle}
                      </div>
                      <div className="font-jp text-sm">{bookCover.jpSubtitle}</div>
                    </div>
                    <MangaArtwork
                      src={bookCover.coverArtwork}
                      alt={bookCover.mainTitle}
                      variant="lp-1"
                      hasAsset={false}
                    />
                  </div>
                )}
              </div>

              {/* INSIDE-LEFT PAGE FACE (180deg, backface-hidden) */}
              <div
                style={{ transform: "rotateY(180deg) translateZ(1px)" }}
                className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden border-[1.5px] border-[#111315] bg-[#FFFFFF] p-4 shadow-[-4px_6px_0px_rgba(17,19,21,0.12)]"
              >
                <div className="spine-crease-left pointer-events-none absolute inset-y-0 right-0 w-10" />

                <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#111315]/20 pb-2 font-mono-tech text-[10px] tracking-widest text-[#5A626A]">
                  <span>PAGE {openSpread.leftPageNumber}</span>
                  <span>{bookCover.jpSubtitle}</span>
                </div>

                <div className="relative z-10 my-2.5 flex min-h-0 flex-1 flex-col gap-2.5">
                  {openSpread.leftPanels.map((panel) => (
                    <SpreadPanelCard
                      key={panel.id}
                      panel={panel}
                      hasAsset={Boolean(availableAssets[panel.image])}
                      priority
                    />
                  ))}
                </div>

                <div className="relative z-10 flex shrink-0 items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#5A626A]">
                  <span>{bookCover.crescentLabel}</span>
                  <span>+ × +</span>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue (Plain text only, no pill container) */}
        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#111315]"
        >
          <span>{bookCover.scrollHint}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#111315]" />
        </div>
      </div>

      {/* ==================== MOBILE 2D BOOK OPENING -> STACKED SPREAD ==================== */}
      <div className="lg:hidden">
        <div
          ref={mobileHeroRef}
          className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden border-b-[1.5px] border-[#111315] bg-[#FAF9F6] px-5 py-6"
        >
          {/* Vol. 01 Exclusive Sword Graveyard Video Background (Mobile) */}
          {(hasStageVideo || hasStagePoster) && (
            <div
              ref={mobileBgRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
            >
              {hasStageVideo && !bgVideoFailed && activeVideoViewport === "mobile" ? (
                <video
                  src={bookCover.stageBackground}
                  poster={
                    hasStagePoster ? bookCover.stageBackgroundPoster : undefined
                  }
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onError={() => setBgVideoFailed(true)}
                  className="h-full w-full object-cover object-center opacity-90 motion-reduce:hidden"
                />
              ) : null}
              {hasStagePoster && (
                <Image
                  src={bookCover.stageBackgroundPoster}
                  alt=""
                  width={1344}
                  height={767}
                  loading="lazy"
                  sizes="100vw"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className={`h-full w-full object-cover object-center opacity-90 ${
                    hasStageVideo && !bgVideoFailed && activeVideoViewport === "mobile"
                      ? "hidden motion-reduce:block"
                      : "block"
                  }`}
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(250,249,246,0.28) 0%, rgba(250,249,246,0.08) 40%, rgba(250,249,246,0.92) 100%)",
                }}
              />
            </div>
          )}

          <h1 className="sr-only">
            {bookCover.mainTitle} — {bookCover.jpSubtitle}
          </h1>

          {/* Top Micro Header */}
          <div className="pointer-events-none absolute top-4 inset-x-5 z-10 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#111315]/75">
            <span>+ VOLUME 01</span>
            <span>{bookCover.topRightLabel}</span>
          </div>

          {/* Lightweight 2D Manga Cover Card on Mobile */}
          <div
            ref={mobileBookRef}
            className="relative z-20 aspect-[4/5] w-[min(88vw,calc(74svh*0.8))] max-w-[440px]"
          >
            {/* Under-page revealed smoothly as cover lifts */}
            <div
              ref={mobileUnderPageRef}
              className="absolute inset-0 z-0 flex flex-col justify-between overflow-hidden border-[1.5px] border-[#111315] bg-[#FFFFFF] p-3.5 shadow-[4px_6px_0px_rgba(17,19,21,0.12)]"
            >
              <div className="spine-crease-right pointer-events-none absolute inset-y-0 left-0 w-7" />
              <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#111315]/20 pb-1.5 font-mono-tech text-[9px] tracking-widest text-[#5A626A]">
                <span>OPENING VOLUME</span>
                <span>PAGE {openSpread.leftPageNumber}</span>
              </div>
              <div className="relative z-10 my-2 flex min-h-0 flex-1 flex-col gap-2.5">
                <SpreadPanelCard
                  panel={openSpread.leftPanels[0]}
                  hasAsset={Boolean(
                    availableAssets[openSpread.leftPanels[0]?.image ?? ""]
                  )}
                />
              </div>
              <div className="relative z-10 shrink-0 text-right font-mono-tech text-[9px] text-[#5A626A]">
                CONTINUE ↓
              </div>
            </div>

            {/* Mobile Front Cover Card */}
            <div
              ref={mobileCoverCardRef}
              className="absolute inset-0 z-20 overflow-hidden border-[1.5px] border-[#111315] bg-[#FAF9F6] shadow-[6px_8px_0px_rgba(17,19,21,0.16)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-4 bg-gradient-to-r from-[#111315]/26 via-[#111315]/6 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-2.5 z-20 w-[2px] border-l border-[#111315]/35"
              />

              {hasCoverPng && !coverImgFailed ? (
                <Image
                  src={bookCover.coverArtwork}
                  alt={`${bookCover.mainTitle} (${bookCover.jpSubtitle}) manga cover`}
                  width={1817}
                  height={2272}
                  priority={true}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 768px) 90vw, 50vw"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onError={() => setCoverImgFailed(true)}
                  className="h-full w-full select-none object-cover object-center"
                />
              ) : (
                <MangaArtwork
                  src={bookCover.coverArtwork}
                  alt={bookCover.mainTitle}
                  variant="lp-1"
                  hasAsset={false}
                />
              )}
            </div>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-5 z-10 font-jp text-sm font-bold tracking-[0.2em] text-[#111315]"
          >
            {bookCover.bottomLeftJp}
          </span>

          <div
            ref={mobileHintRef}
            className="pointer-events-none absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#111315]"
          >
            <span>{bookCover.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#111315]" />
          </div>
        </div>

        {/* Stacked Two-Page Black & White Manga Spread (Page 01 above Page 02) */}
        <div
          ref={mobileSpreadRef}
          className="mx-auto flex max-w-xl flex-col gap-6 bg-[#FAF9F6] px-4 py-10 sm:px-6"
        >
          {/* PAGE 01 */}
          <article className="mobile-spread-card border-[1.5px] border-[#111315] bg-[#FFFFFF] p-4 shadow-[4px_6px_0px_rgba(17,19,21,0.12)]">
            <div className="mb-3.5 flex items-center justify-between border-b border-[#111315]/20 pb-2 font-mono-tech text-[10px] tracking-widest text-[#5A626A]">
              <span>PAGE {openSpread.leftPageNumber}</span>
              <span>{bookCover.jpSubtitle}</span>
            </div>
            <div className="flex flex-col gap-4">
              {openSpread.leftPanels.map((panel) => (
                <SpreadPanelCard
                  key={panel.id}
                  panel={panel}
                  hasAsset={Boolean(availableAssets[panel.image])}
                  stacked
                />
              ))}
            </div>
            <div className="mt-3.5 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#5A626A]">
              <span>{bookCover.crescentLabel}</span>
              <span>+ × +</span>
            </div>
          </article>

          {/* PAGE 02 */}
          <article className="mobile-spread-card border-[1.5px] border-[#111315] bg-[#FFFFFF] p-4 shadow-[4px_6px_0px_rgba(17,19,21,0.12)]">
            <div className="mb-3.5 flex items-center justify-between border-b border-[#111315]/20 pb-2 font-mono-tech text-[10px] tracking-widest text-[#5A626A]">
              <span>{bookCover.mainTitle}</span>
              <span>PAGE {openSpread.rightPageNumber}</span>
            </div>
            <div className="flex flex-col gap-4">
              {openSpread.rightPanels.map((panel) => (
                <SpreadPanelCard
                  key={panel.id}
                  panel={panel}
                  hasAsset={Boolean(availableAssets[panel.image])}
                  stacked
                />
              ))}
            </div>
            <div className="mt-3.5 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#5A626A]">
              <span>+ × +</span>
              <span>CONTINUE ↓</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

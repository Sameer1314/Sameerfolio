"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { MangaWorkItem, PORTFOLIO_DATA } from "@/data/portfolioData";
import MangaArtwork from "@/components/core/MangaArtwork";

function EditorialXRayWireframe({
  src,
  alt,
  hasAsset,
}: {
  src: string;
  alt: string;
  hasAsset: boolean;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FFFFFF] text-[#111315]">
      {/* Monochrome Browser Wireframe Chrome */}
      <div className="flex items-center justify-between border-b border-[#111315] bg-[#FAF9F6] px-2.5 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 bg-[#111315]" />
          <span className="h-1.5 w-1.5 border border-[#111315]" />
          <span className="font-mono-tech text-[8px] font-bold tracking-wider text-[#111315]">
            PORTABLEXRAYINMUMBAI.COM
          </span>
        </div>
        <span className="border border-[#111315] bg-[#111315] px-1.5 py-0.5 font-mono-tech text-[7px] font-bold tracking-widest text-[#FAF9F6]">
          UI // SEO
        </span>
      </div>

      {/* Editorial Split Wireframe Body */}
      <div className="grid flex-1 grid-cols-12 items-center gap-2.5 px-3 py-2.5">
        <div className="col-span-7 flex flex-col justify-center space-y-2">
          <span className="w-fit border border-[#111315]/40 bg-[#FAF9F6] px-1.5 py-0.5 font-mono-tech text-[7px] font-bold tracking-widest text-[#111315]">
            HOME DIAGNOSTICS • 24/7
          </span>
          <div className="font-display text-xs font-extrabold leading-tight tracking-tight text-[#111315] sm:text-sm">
            PORTABLE X-RAY &amp; ECG
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full bg-[#111315]/20" />
            <div className="h-1 w-4/5 bg-[#111315]/15" />
          </div>
          <div className="inline-flex w-fit items-center gap-1 bg-[#111315] px-2 py-1 font-mono-tech text-[7px] font-bold tracking-widest text-[#FAF9F6]">
            <span>BOOK WHATSAPP</span>
            <span>→</span>
          </div>
        </div>

        {/* Framed Monochrome Mark Inside Wireframe Card */}
        <div className="col-span-5 flex h-24 items-center justify-center border border-[#111315] bg-[#FAF9F6] p-1.5">
          <MangaArtwork
            src={src}
            alt={alt}
            variant="work-01"
            hasAsset={hasAsset}
            containImage
            className="grayscale contrast-125"
          />
        </div>
      </div>

      {/* Wireframe Schema Footer */}
      <div className="flex items-center justify-between border-t border-[#111315]/20 bg-[#FAF9F6] px-2.5 py-1 font-mono-tech text-[7px] font-semibold tracking-wider text-[#5A626A]">
        <span>MUMBAI • THANE</span>
        <span className="text-[#111315]">JSON-LD: ACTIVE</span>
      </div>
    </div>
  );
}

function ChapterNotesAccordion({
  id,
  isOpen,
  highlights,
}: {
  id: string;
  isOpen: boolean;
  highlights: string[];
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;

    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      gsap.set(panel, {
        display: isOpen ? "block" : "none",
        clipPath: isOpen ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
        opacity: isOpen ? 1 : 0,
      });
      gsap.set(content, { y: 0, opacity: isOpen ? 1 : 0, force3D: true });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.killTweensOf([panel, content]);

      if (prefersReducedMotion) {
        gsap.set(panel, {
          display: isOpen ? "block" : "none",
          clipPath: isOpen ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
          opacity: isOpen ? 1 : 0,
        });
        gsap.set(content, { y: 0, opacity: isOpen ? 1 : 0 });
        ScrollTrigger.refresh();
        return;
      }

      if (isOpen) {
        gsap.set(panel, { display: "block", willChange: "clip-path, opacity" });
        ScrollTrigger.refresh();
        gsap.fromTo(
          panel,
          { clipPath: "inset(0 0 100% 0)", opacity: 0 },
          {
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 0.34,
            ease: "power2.out",
            onComplete: () => {
              gsap.set(panel, { clearProps: "willChange,clipPath" });
            },
          }
        );
        gsap.fromTo(
          content,
          { y: -8, opacity: 0, force3D: true },
          {
            y: 0,
            opacity: 1,
            duration: 0.28,
            delay: 0.04,
            ease: "power2.out",
            force3D: true,
          }
        );
      } else {
        gsap.set(panel, { willChange: "clip-path, opacity" });
        gsap.to(content, {
          y: -4,
          opacity: 0,
          duration: 0.16,
          ease: "power2.in",
          force3D: true,
        });
        gsap.to(panel, {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0,
          duration: 0.24,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(panel, { display: "none", clearProps: "willChange" });
            ScrollTrigger.refresh();
          },
        });
      }
    });

    return () => ctx.revert();
  }, [isOpen]);

  return (
    <div
      id={`chapter-notes-${id}`}
      ref={panelRef}
      aria-hidden={!isOpen}
      className={`overflow-hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        ref={contentRef}
        className="mt-5 border-t border-[#111315]/15 pt-4"
      >
        <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#111315]">
          <span>KEY DELIVERABLES</span>
          <span>+ × +</span>
        </div>
        <ul className="space-y-2 font-sans-editorial text-sm leading-relaxed text-[#111315]/85">
          {highlights.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="font-mono-tech text-xs text-[#111315]">✦</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function MangaGridWorks({
  availableAssets = {},
}: {
  availableAssets?: Record<string, boolean>;
}) {
  const { works } = PORTFOLIO_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleChapter = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const slots = gsap.utils.toArray<HTMLElement>(".work-stack-slot");

          slots.forEach((slot, idx) => {
            const depthEl = slot.querySelector<HTMLElement>(".work-stack-depth");
            const fgScrollEl =
              slot.querySelector<HTMLElement>(".manga-3d-fg-scroll");
            const bgScrollEl =
              slot.querySelector<HTMLElement>(".manga-3d-bg-scroll");

            // 3D pop-out on scroll entry; clears transform & willChange once idle
            if (fgScrollEl && bgScrollEl) {
              const entryTl = gsap.timeline({
                scrollTrigger: {
                  trigger: slot,
                  start: "top 84%",
                  once: true,
                },
                onStart: () => {
                  fgScrollEl.style.willChange = "transform";
                  bgScrollEl.style.willChange = "transform";
                },
                onComplete: () => {
                  fgScrollEl.style.willChange = "auto";
                  bgScrollEl.style.willChange = "auto";
                },
              });

              entryTl
                .fromTo(
                  fgScrollEl,
                  { z: 0, scale: 1, force3D: true },
                  {
                    z: 35,
                    scale: 1.06,
                    duration: 0.45,
                    ease: "power2.out",
                    force3D: true,
                  },
                  0
                )
                .fromTo(
                  bgScrollEl,
                  { z: 0, force3D: true },
                  { z: -20, duration: 0.45, ease: "power2.out", force3D: true },
                  0
                )
                .to(
                  fgScrollEl,
                  {
                    z: 0,
                    scale: 1,
                    duration: 0.48,
                    ease: "power2.inOut",
                    clearProps: "transform",
                  },
                  0.45
                )
                .to(
                  bgScrollEl,
                  {
                    z: 0,
                    duration: 0.48,
                    ease: "power2.inOut",
                    clearProps: "transform",
                  },
                  0.45
                );
            }

            // Desktop sticky stacking depth (1 -> 0.98 as subsequent card glides over)
            const nextSlot = slots[idx + 1];
            if (depthEl && nextSlot) {
              gsap.fromTo(
                depthEl,
                { scale: 1, force3D: true },
                {
                  scale: 0.98,
                  transformOrigin: "center top",
                  ease: "none",
                  force3D: true,
                  scrollTrigger: {
                    trigger: nextSlot,
                    start: "top 85%",
                    end: "top 20%",
                    scrub: 0.35,
                    invalidateOnRefresh: true,
                    onToggle: (self) => {
                      depthEl.style.willChange = self.isActive
                        ? "transform"
                        : "auto";
                    },
                  },
                }
              );
            }
          });
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    // Mobile (< 1024px): lightweight 2D opacity/translate transitions (no heavy 3D preserve-3d)
    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>(".work-stack-depth");
          cards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 20, opacity: 0.72, force3D: true },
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
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative w-full border-t border-[#111315]/10 bg-[#FAF9F6] py-24 text-[#111315] lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Editorial Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#111315]/15 pb-8 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.22em] text-[#5A626A]">
              <span>02 // ARCHIVE</span>
              <span>+ × +</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-[#111315] sm:text-5xl">
              CHAPTERS &amp;
              <br />
              MILESTONES
            </h2>
          </div>

          <p className="font-sans-editorial text-base font-semibold tracking-wider text-[#111315] md:text-lg">
            WORK ,PROJECTS &amp; EDUCATION
          </p>
        </div>

        {/* Sticky Stacking Editorial Cards (Desktop) / Clean Vertical Stack (Mobile) */}
        <div className="flex flex-col gap-10 pb-4 lg:gap-16">
          {works.map((work: MangaWorkItem, idx: number) => {
            const isExpanded = Boolean(expandedIds[work.id]);
            const stackStyle = {
              "--stack-top": `${88 + idx * 24}px`,
              zIndex: 10 + idx,
            } as React.CSSProperties;

            return (
              <div
                key={work.id}
                style={stackStyle}
                className="work-stack-slot lg:sticky lg:top-[var(--stack-top)]"
              >
                <div className="work-stack-depth">
                  <article className="manga-work-card group flex flex-col p-6 sm:p-7 lg:grid lg:grid-cols-12 lg:gap-8">
                    {/* Left 3D Manga Breakout Frame (NO overflow:hidden on outer perspective wrapper) */}
                    <div
                      data-cursor-interactive="true"
                      className="relative h-64 shrink-0 sm:h-72 lg:col-span-5 lg:h-[304px] lg:self-start lg:[perspective:1000px]"
                    >
                      <div className="relative h-full w-full lg:[transform-style:preserve-3d]">
                        {/* Background Layer: Halftone Dots + Registration Trims + Vertical JP */}
                        <div className="manga-3d-bg-scroll absolute inset-0 lg:[transform-style:preserve-3d]">
                          <div
                            className="manga-3d-bg-hover manga-3d-panel relative h-full w-full border-[1.5px] border-[#111315] bg-[#FAF9F6] transition-transform duration-300 ease-out lg:group-hover:[transform:translateZ(-20px)]"
                            style={{
                              backgroundImage:
                                "radial-gradient(rgba(17, 19, 21, 0.16) 1px, transparent 1px)",
                              backgroundSize: "7px 7px",
                            }}
                          >
                            {/* Top-left Chapter Badge */}
                            <div className="absolute top-2.5 left-2.5 z-10 border border-[#111315] bg-[#FFFFFF] px-2 py-0.5 font-mono-tech text-[9px] font-bold tracking-widest text-[#111315]">
                              {work.index} // {work.period}
                            </div>

                            {/* Top-right Registration Mark */}
                            <span
                              aria-hidden="true"
                              className="absolute top-2.5 right-2.5 font-mono-tech text-[9px] font-bold tracking-[0.2em] text-[#111315]"
                            >
                              + × +
                            </span>

                            {/* Bottom-left Star Registration Trim */}
                            <span
                              aria-hidden="true"
                              className="absolute bottom-2 left-2.5 font-mono-tech text-[11px] font-bold text-[#111315]"
                            >
                              ✦
                            </span>

                            {/* Right-edge Vertical Japanese Text */}
                            <span
                              aria-hidden="true"
                              className="jp-vertical font-jp absolute right-1.5 bottom-3 text-[9px] font-bold text-[#111315]/80"
                            >
                              {work.jpSubtitle}
                            </span>
                          </div>
                        </div>

                        {/* Foreground Layer: Pops Forward in 3D on Hover & Scroll Entry */}
                        <div className="manga-3d-fg-scroll pointer-events-none absolute inset-x-7 inset-y-8 sm:inset-x-8 sm:inset-y-8 lg:[transform-style:preserve-3d]">
                          <div className="manga-3d-fg-hover manga-3d-panel pointer-events-auto relative h-full w-full overflow-hidden border-[1.5px] border-[#111315] bg-[#FFFFFF] shadow-[3px_3px_0px_#111315] transition-transform duration-300 ease-out lg:group-hover:[transform:translateZ(35px)_scale(1.06)]">
                            {work.artworkImage === "/images/MDPortableX-ray.png" ? (
                              <EditorialXRayWireframe
                                src={work.artworkImage}
                                alt={work.title}
                                hasAsset={Boolean(
                                  availableAssets[work.artworkImage]
                                )}
                              />
                            ) : (
                              <MangaArtwork
                                src={work.artworkImage}
                                alt={work.title}
                                variant={
                                  work.id === "work-01"
                                    ? "work-02"
                                    : work.id === "work-02"
                                      ? "work-01"
                                      : "work-03"
                                }
                                hasAsset={Boolean(
                                  availableAssets[work.artworkImage]
                                )}
                                containImage={work.containImage}
                                className="grayscale contrast-125"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Editorial Details */}
                    <div className="mt-6 flex flex-1 flex-col justify-between lg:col-span-7 lg:mt-0">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#5A626A]">
                          <span>{work.category}</span>
                          <span className="font-jp font-bold text-[#111315]">
                            {work.jpSubtitle}
                          </span>
                        </div>

                        <h3 className="font-display mt-2.5 text-2xl font-extrabold tracking-tight text-[#111315] sm:text-3xl">
                          {work.title}
                        </h3>

                        <p className="mt-1 font-mono-tech text-xs font-medium text-[#5A626A]">
                          {work.role}
                        </p>

                        <p className="mt-3.5 font-sans-editorial text-sm leading-relaxed text-[#111315]/85 sm:text-[15px]">
                          {work.summary}
                        </p>

                        {/* Bold Inline Key Impact Metrics */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {work.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="inline-flex items-center gap-1.5 border-[1.5px] border-[#111315] bg-[#111315] px-2.5 py-1 font-mono-tech text-[10px] font-bold tracking-[0.1em] text-[#FAF9F6]"
                            >
                              <span>✦</span>
                              <span>{metric}</span>
                            </span>
                          ))}
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {work.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[#111315]/30 bg-[#FAF9F6] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#111315]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Inline Expandable Chapter Notes Accordion */}
                        <ChapterNotesAccordion
                          id={work.id}
                          isOpen={isExpanded}
                          highlights={work.highlights}
                        />
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#111315]/10 pt-5">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`chapter-notes-${work.id}`}
                          onClick={() => toggleChapter(work.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-[11px] font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#FAF9F6]"
                        >
                          {isExpanded ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {isExpanded
                              ? "Hide Chapter Notes"
                              : "Read Chapter Notes"}
                          </span>
                        </button>

                        {work.liveUrl && (
                          <a
                            href={work.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111315] bg-[#111315] px-4 py-2 font-mono-tech text-[11px] font-semibold text-[#FAF9F6] transition-transform hover:-translate-y-0.5"
                          >
                            <span>Visit Live Site</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

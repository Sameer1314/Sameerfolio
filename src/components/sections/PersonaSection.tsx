"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import MangaArtwork from "@/components/core/MangaArtwork";

const CARD_LAYOUT_CLASSES = [
  "z-10 sm:mr-auto sm:w-[76%]",
  "z-20 -mt-10 sm:-mt-16 sm:ml-auto sm:w-[74%]",
  "z-30 -mt-10 sm:-mt-14 sm:mx-auto sm:w-[72%]",
];

export default function PersonaSection({
  availableAssets = {},
}: {
  availableAssets?: Record<string, boolean>;
}) {
  const { persona } = PORTFOLIO_DATA;
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>(".persona-parallax-card");
          cards.forEach((card) => {
            const speed = Number(card.dataset.speed ?? "0");
            gsap.fromTo(
              card,
              { y: -speed },
              {
                y: speed,
                ease: "none",
                force3D: true,
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.25,
                  onToggle: (self) => {
                    card.style.willChange = self.isActive ? "transform" : "auto";
                  },
                },
              }
            );
          });
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>(".persona-parallax-card");
          cards.forEach((card) => {
            const speed = Number(card.dataset.speed ?? "0") * 0.45;
            gsap.fromTo(
              card,
              { y: 18 - speed, opacity: 0.8 },
              {
                y: speed,
                opacity: 1,
                ease: "none",
                force3D: true,
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "bottom 20%",
                  scrub: 0.25,
                  onToggle: (self) => {
                    card.style.willChange = self.isActive ? "transform" : "auto";
                  },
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
      id="persona"
      ref={sectionRef}
      className="relative w-full bg-[#FAF9F6] py-24 text-[#111315] lg:py-36"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-12 lg:gap-20">
        {/* Left Column: Clean Editorial Typography + Japanese Quote + Pill Resume Button */}
        <div className="space-y-8 lg:col-span-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.22em] text-[#5A626A]">
              <span>01 // PROFILE</span>
              <span>✦</span>
              <span>+ × +</span>
            </div>
            <h2 className="font-display text-5xl font-extrabold tracking-tight text-[#111315] sm:text-6xl">
              {persona.heading}
            </h2>
          </div>

          <div className="space-y-5 font-sans-editorial text-base leading-relaxed text-[#111315]/90 sm:text-[17px]">
            {persona.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Japanese Quote + English Translation */}
          <blockquote className="border-l-2 border-[#111315] pl-5 py-1 space-y-2.5">
            <p className="font-jp whitespace-pre-line text-lg font-bold leading-relaxed text-[#111315] sm:text-xl">
              {persona.jpQuote}
            </p>
            <p className="font-sans-editorial text-sm italic text-[#5A626A]">
              {persona.enQuoteTranslation}
            </p>
          </blockquote>

          {/* Clean Rounded-Pill Resume CTA */}
          <div className="pt-2">
            <a
              href={persona.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF] px-7 py-3 font-mono-tech text-xs font-semibold tracking-widest text-[#111315] shadow-[0_8px_24px_-10px_rgba(17,19,21,0.2)] transition-[transform,background-color,color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#111315] hover:text-[#FAF9F6] motion-reduce:transition-none motion-reduce:hover:transform-none"
            >
              <span>{persona.resumeLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Column: 3 Staggered Overlapping B&W Manga Artwork Cards */}
        <div className="relative flex flex-col lg:col-span-6">
          {persona.staggeredCards.map((card, idx) => (
            <article
              key={card.id}
              data-speed={card.parallaxSpeed}
              tabIndex={0}
              className={`persona-parallax-card group relative ${
                CARD_LAYOUT_CLASSES[idx] ?? ""
              }`}
            >
              <div className="manga-frame px-2.5 pb-2.5 pt-0 transition-transform duration-300 group-hover:-translate-y-1">
              {/* Inner Monochrome Artwork + Vertical JP Tag */}
              <div className="relative flex items-stretch gap-2">
                <div
                  className={`relative flex-1 overflow-hidden border border-t-0 border-[#111315] ${
                    card.containImage ? "bg-[#FFFFFF]" : "bg-[#FAF9F6]"
                  } ${
                    card.definition ? "min-h-52 sm:min-h-56" : "h-52 sm:h-56"
                  }`}
                >
                  {card.definition ? (
                    <div className="relative flex h-full min-h-52 flex-col justify-between p-4 sm:min-h-56 sm:p-5">
                      <div className="manga-halftone pointer-events-none absolute inset-0 opacity-25" />
                      <div className="relative z-10 space-y-1">
                        <p className="font-jp text-xl font-bold leading-tight tracking-wide text-[#111315] sm:text-2xl">
                          {card.definition.jpWord}
                        </p>
                        <p className="font-display text-lg font-extrabold tracking-tight text-[#111315] sm:text-xl">
                          {card.definition.romanji}
                        </p>
                        <p className="font-mono-tech text-[10px] tracking-wide text-[#5A626A] sm:text-[11px]">
                          {card.definition.phonetic}
                        </p>
                      </div>
                      <p className="relative z-10 mt-3 border-t border-[#111315]/15 pt-2.5 font-sans-editorial text-xs leading-relaxed text-[#111315]/90 sm:text-[13px]">
                        {card.definition.meaning}
                      </p>
                    </div>
                  ) : (
                    <MangaArtwork
                      src={card.image ?? ""}
                      alt={card.frameLabel}
                      variant={
                        card.id as "art-card-1" | "art-card-2" | "art-card-3"
                      }
                      hasAsset={Boolean(card.image && availableAssets[card.image])}
                      containImage={Boolean(card.containImage)}
                    />
                  )}
                </div>

                {/* Vertical JP Tag Sidebar */}
                <div className="mt-2.5 flex w-7 flex-col items-center justify-between border border-[#111315]/25 bg-[#FAF9F6] py-2">
                  <span className="jp-vertical font-jp text-[10px] font-bold text-[#111315]">
                    {card.jpVerticalTag}
                  </span>
                  <span className="font-mono-tech text-[8px] text-[#5A626A]">
                    +
                  </span>
                </div>
              </div>

              {/* Bottom Scale Bar Trim */}
              <div className="mt-2 flex items-center justify-between gap-3">
                <div className="h-[3px] flex-1 bg-[#111315]/15">
                  <div
                    className="h-full bg-[#111315]"
                    style={{ width: `${55 + idx * 15}%` }}
                  />
                </div>
                <span className="font-mono-tech text-[9px] text-[#5A626A]">
                  0{idx + 1} / 03
                </span>
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

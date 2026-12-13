"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function ArsenalSection() {
  const { skillsMatrix, bookCover } = PORTFOLIO_DATA;

  return (
    <section
      id="arsenal"
      className="relative w-full border-t border-[#111315]/15 bg-[#FAF9F6] py-24 text-[#111315] lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Skills Matrix Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#111315]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#5A626A]">
              03 // ARSENAL
            </div>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#111315] sm:text-5xl">
              SYSTEMS &amp; STACK
            </h2>
          </div>

          <div className="font-jp text-sm font-bold tracking-widest text-[#5A626A]">
            {bookCover.jpSubtitle}
          </div>
        </div>

        {/* Monochrome 3-Column Skills Matrix */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {skillsMatrix.map((group, idx) => {
            const volumeTag = `VOL. 0${idx + 1}`;
            const moduleCount = `${String(group.items.length).padStart(2, "0")} MODULES // VERIFIED`;

            return (
              <div
                key={group.group}
                className="manga-skill-card flex flex-col overflow-hidden"
              >
                {/* Card Header Band with Halftone Texture Strip */}
                <div className="border-b border-[#111315]/15 bg-[#FAF9F6]/60">
                  <div
                    aria-hidden="true"
                    className="manga-halftone h-2.5 w-full border-b border-[#111315]/10 opacity-75"
                  />
                  <div className="flex items-center justify-between gap-3 px-6 py-3.5 font-mono-tech text-[11px] font-bold tracking-[0.18em] text-[#111315]">
                    <span>{group.group}</span>
                    <span className="flex shrink-0 items-center gap-2 text-[#5A626A]">
                      <span>{volumeTag}</span>
                      <span className="text-[#111315]">✦</span>
                    </span>
                  </div>
                </div>

                {/* Interactive Skill Rows */}
                <ul className="flex-1 space-y-2.5 p-6 font-sans-editorial text-sm text-[#111315]/90">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-center gap-2.5 py-0.5"
                    >
                      <span
                        aria-hidden="true"
                        className="relative flex h-3 w-3 shrink-0 items-center justify-center"
                      >
                        <span className="h-1.5 w-1.5 bg-[#111315] transition-[transform,opacity] duration-150 group-hover/item:scale-0 group-hover/item:opacity-0" />
                        <span className="absolute scale-50 font-mono-tech text-[11px] leading-none text-[#111315] opacity-0 transition-[transform,opacity] duration-150 group-hover/item:scale-100 group-hover/item:opacity-100">
                          ✦
                        </span>
                      </span>
                      <span className="transition-transform duration-150 ease-out group-hover/item:translate-x-1 group-hover/item:text-[#111315]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Compact Bottom Status Bar */}
                <div className="mt-auto flex items-center justify-between border-t border-[#111315]/15 bg-[#FAF9F6]/70 px-6 py-2.5 font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[#5A626A]">
                  <span>{moduleCount}</span>
                  <span aria-hidden="true" className="text-[#111315]/60">
                    + × +
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

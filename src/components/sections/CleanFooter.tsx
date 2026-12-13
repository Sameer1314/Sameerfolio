"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "@/components/core/SmoothScroll";

type CopyTarget = "email" | "phone" | null;

const ACTION_PILL_BASE =
  "relative inline-flex w-full items-center justify-between gap-3 rounded-full border-[1.5px] border-[#111315] px-5 py-2.5 font-mono-tech text-xs font-medium transition-[transform,background-color,color] duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[3px_3px_0px_#111315] after:opacity-0 after:transition-opacity after:duration-200 hover:after:opacity-100 motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:after:transition-none";

export default function CleanFooter() {
  const { contact, bookCover, persona } = PORTFOLIO_DATA;
  const { scrollTo } = useSmoothScroll();
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (target: Exclude<CopyTarget, null>, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopiedTarget(target);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedTarget(null);
      }, 2000);
    } catch {
      // Clipboard access denied; fail silently without breaking UI
    }
  };

  return (
    <footer
      id="connect"
      className="relative w-full border-t border-[#111315]/15 bg-[#FAF9F6] pt-20 pb-28 text-[#111315] lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          {/* Left Column: Connect Identity, End-Stamp, Status & Resume CTA */}
          <div className="max-w-xl space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.22em] text-[#5A626A]">
                <span>04 // CONNECT</span>
                <span>✦</span>
                <span>+ × +</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#111315] sm:text-5xl">
                  CONNECT
                </h2>

                {/* Square Japanese Manga Closing Stamp */}
                <div
                  aria-label="Complete — End of Volume 01"
                  className="flex h-14 w-14 shrink-0 flex-col items-center justify-center border-[1.5px] border-[#111315] bg-[#FFFFFF] p-1 text-center shadow-[2px_2px_0px_#111315]"
                >
                  <span className="font-jp text-lg font-black leading-none text-[#111315]">
                    完
                  </span>
                  <span className="mt-1 font-mono-tech text-[7px] font-bold leading-tight tracking-[0.06em] text-[#111315]">
                    END OF
                    <br />
                    VOL. 01
                  </span>
                </div>
              </div>
            </div>

            {/* Live Status Indicator + Role Availability */}
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="relative mt-2 flex h-2.5 w-2.5 shrink-0 items-center justify-center"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#111315]/40 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#111315]" />
              </span>
              <h3 className="font-display text-xl font-bold leading-snug text-[#111315]/90 sm:text-2xl">
                OPEN FOR SUPPLY CHAIN, ENTERPRISE DATA &amp; WEB ENGINEERING ROLES
              </h3>
            </div>

            {/* Location & Direct Resume PDF Pill */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#5A626A]">
                <MapPin className="h-3.5 w-3.5 text-[#111315]" />
                <span>{contact.location}</span>
              </div>

              <div>
                <a
                  href={persona.resumeUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF] px-5 py-2.5 font-mono-tech text-xs font-semibold tracking-wide text-[#111315] transition-[transform,background-color,color] duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111315] hover:text-[#FAF9F6] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[3px_3px_0px_#111315] after:opacity-0 after:transition-opacity after:duration-200 hover:after:opacity-100 motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:after:transition-none"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Vertically Stacked Connect Pills */}
          <div className="flex w-full flex-col gap-3 sm:max-w-sm lg:ml-auto lg:w-[340px] lg:shrink-0">
            <button
              type="button"
              onClick={() => handleCopy("email", contact.email)}
              aria-label={`Copy email address ${contact.email}`}
              className={`${ACTION_PILL_BASE} bg-[#FFFFFF] text-[#111315] hover:bg-[#111315] hover:text-[#FAF9F6]`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{contact.email}</span>
              </span>
              {copiedTarget === "email" ? (
                <span className="shrink-0 font-mono-tech text-[10px] font-bold tracking-[0.14em]">
                  COPIED ✓
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 opacity-60" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy("phone", contact.phone)}
              aria-label={`Copy phone number ${contact.phone}`}
              className={`${ACTION_PILL_BASE} bg-[#FFFFFF] text-[#111315] hover:bg-[#111315] hover:text-[#FAF9F6]`}
            >
              <span className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span>{contact.phone}</span>
              </span>
              {copiedTarget === "phone" ? (
                <span className="shrink-0 font-mono-tech text-[10px] font-bold tracking-[0.14em]">
                  COPIED ✓
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 opacity-60" />
              )}
            </button>

            {contact.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ACTION_PILL_BASE} bg-[#111315] text-[#FAF9F6] hover:bg-[#FFFFFF] hover:text-[#111315]`}
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Colophon Bar with Return to Cover */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#111315]/15 pt-8 font-mono-tech text-[11px] text-[#5A626A]">
          <span>{bookCover.mainTitle} // VOLUME 01</span>

          <button
            type="button"
            onClick={() => scrollTo(0, { duration: 1.4 })}
            className="group relative inline-flex items-center gap-2 rounded-full border border-[#111315]/20 bg-[#FFFFFF]/90 px-4 py-2 font-mono-tech text-[10px] font-bold tracking-[0.16em] text-[#111315] transition-[transform,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#111315]/85 hover:bg-[#111315] hover:text-[#FAF9F6] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[0_10px_24px_-8px_rgba(17,19,21,0.28)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:after:transition-none"
          >
            <ArrowUp className="h-3 w-3 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none" />
            <span>RETURN TO COVER</span>
          </button>

          <span>+ × + MONOCHROME EDITION © 2026</span>
        </div>
      </div>
    </footer>
  );
}

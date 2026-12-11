"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function CleanFooter() {
  const { skillsMatrix, contact, bookCover } = PORTFOLIO_DATA;

  return (
    <footer
      id="arsenal"
      className="relative w-full border-t border-[#111315]/15 bg-[#FAF9F6] pt-24 pb-28 text-[#111315] lg:pt-32 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Skills Matrix Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#111315]/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#5A626A]">
              03 // ARSENAL &amp; CONTACT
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
          {skillsMatrix.map((group) => (
            <div key={group.group} className="manga-frame p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#111315]/15 pb-3 font-mono-tech text-[11px] font-bold tracking-[0.18em] text-[#111315]">
                <span>{group.group}</span>
                <span>✦</span>
              </div>
              <ul className="space-y-2.5 font-sans-editorial text-sm text-[#111315]/90">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-[#111315]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Direct Contact Strip */}
        <div className="mt-16 border-t border-[#111315]/15 pt-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#5A626A]">
                <MapPin className="h-3.5 w-3.5 text-[#111315]" />
                <span>{contact.location}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#111315] sm:text-3xl">
                OPEN FOR WEB ENGINEERING &amp; OPERATIONS ROLES
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF] px-5 py-2.5 font-mono-tech text-xs font-medium text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#FAF9F6]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{contact.email}</span>
              </a>

              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111315] bg-[#FFFFFF] px-5 py-2.5 font-mono-tech text-xs font-medium text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#FAF9F6]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{contact.phone}</span>
              </a>

              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111315] bg-[#111315] px-5 py-2.5 font-mono-tech text-xs font-medium text-[#FAF9F6] transition-transform hover:-translate-y-0.5"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[#5A626A]">
            <span>{bookCover.mainTitle} // VOLUME 01</span>
            <span>+ × + MONOCHROME EDITION © 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

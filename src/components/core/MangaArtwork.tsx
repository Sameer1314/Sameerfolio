"use client";

import React, { useState } from "react";
import Image from "next/image";

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/manga-cover-warrior.png": { width: 1817, height: 2272 },
  "/images/sword-graveyard-bg.jpg": { width: 1344, height: 767 },
  "/images/persona.png": { width: 1213, height: 832 },
  "/images/workexp.jpg": { width: 736, height: 736 },
  "/images/skills.jpg": { width: 1200, height: 405 },
  "/images/connect.png": { width: 1740, height: 544 },
  "/images/fig-03.jpg": { width: 727, height: 476 },
  "/images/fig-02.png": { width: 608, height: 432 },
  "/images/work.jpg": { width: 864, height: 486 },
  "/images/MDPortableX-ray.png": { width: 512, height: 512 },
  "/images/edu.jpg": { width: 828, height: 859 },
};

interface MangaArtworkProps {
  src: string;
  alt: string;
  variant:
    | "lp-1"
    | "lp-2"
    | "rp-1"
    | "rp-2"
    | "art-card-1"
    | "art-card-2"
    | "art-card-3"
    | "work-01"
    | "work-02"
    | "work-03";
  hasAsset?: boolean;
  containImage?: boolean;
  colorful?: boolean;
  priority?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
  className?: string;
}

function MonochromeMangaVector({
  variant,
}: {
  variant: MangaArtworkProps["variant"];
}) {
  if (variant === "lp-1" || variant === "art-card-1") {
    // Minimalist Ronin silhouette + crescent moon + ink speed lines
    return (
      <svg
        viewBox="0 0 360 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect width="360" height="260" fill="#FAF9F6" />
        <path
          d="M275 42 A36 36 0 1 0 302 96 A28 28 0 1 1 275 42 Z"
          fill="#111315"
        />
        <g stroke="#111315" strokeWidth="1" opacity="0.22">
          <line x1="20" y1="220" x2="120" y2="120" />
          <line x1="35" y1="235" x2="145" y2="125" />
          <line x1="240" y1="230" x2="340" y2="130" />
        </g>
        <path
          d="M150 260 L162 154 L132 136 L160 110 L172 78 C176 66 196 66 200 78 L210 112 L238 140 L206 160 L220 260 Z"
          fill="#111315"
        />
        <circle cx="184" cy="64" r="14" fill="#111315" />
        <path
          d="M116 184 L268 136"
          stroke="#111315"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M116 184 L268 136"
          stroke="#FAF9F6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "lp-2" || variant === "work-02") {
    // Enterprise SAP / Logistic Grid Fortress + Katana Slash
    return (
      <svg
        viewBox="0 0 360 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect width="360" height="260" fill="#FFFFFF" />
        <g stroke="#111315" strokeWidth="1" opacity="0.16">
          <path d="M0 60 H360 M0 120 H360 M0 180 H360" />
          <path d="M60 0 V260 M150 0 V260 M240 0 V260 M300 0 V260" />
        </g>
        <rect
          x="74"
          y="78"
          width="212"
          height="112"
          fill="#FAF9F6"
          stroke="#111315"
          strokeWidth="2.5"
        />
        <rect x="96" y="102" width="68" height="64" fill="#111315" />
        <rect
          x="180"
          y="102"
          width="84"
          height="24"
          stroke="#111315"
          strokeWidth="2"
        />
        <rect
          x="180"
          y="138"
          width="84"
          height="28"
          stroke="#111315"
          strokeWidth="2"
        />
        <path
          d="M42 214 L318 46"
          stroke="#111315"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "rp-1" || variant === "art-card-2" || variant === "work-01") {
    // Torii / Diagnostic Lens + Geometric Manga Beams
    return (
      <svg
        viewBox="0 0 360 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect width="360" height="260" fill="#FAF9F6" />
        <circle
          cx="180"
          cy="130"
          r="74"
          stroke="#111315"
          strokeWidth="2"
          strokeDasharray="16 6"
        />
        <circle cx="180" cy="130" r="48" stroke="#111315" strokeWidth="3.5" />
        <path d="M100 76 H260 L252 90 H108 Z" fill="#111315" />
        <path
          d="M132 90 V218 M228 90 V218"
          stroke="#111315"
          strokeWidth="9"
        />
        <path d="M118 116 H242" stroke="#111315" strokeWidth="4.5" />
      </svg>
    );
  }

  if (variant === "work-03") {
    // Education: Minimalist geometric rings & { } code brackets behind an ink-shaded open hardcover tome / monolith stamped BCA
    return (
      <svg
        viewBox="0 0 360 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect width="360" height="260" fill="#FFFFFF" />

        {/* Subtle architectural grid lines */}
        <g stroke="#111315" strokeWidth="0.75" opacity="0.1">
          <line x1="180" y1="0" x2="180" y2="260" />
          <line x1="0" y1="130" x2="360" y2="130" />
          <line x1="36" y1="24" x2="324" y2="24" />
          <line x1="36" y1="236" x2="324" y2="236" />
        </g>

        {/* Minimalist geometric rings */}
        <g>
          <circle
            cx="180"
            cy="130"
            r="102"
            stroke="#111315"
            strokeWidth="1"
            strokeDasharray="4 6"
            opacity="0.35"
          />
          <circle
            cx="180"
            cy="130"
            r="78"
            stroke="#111315"
            strokeWidth="1.5"
            opacity="0.65"
          />
          <circle
            cx="180"
            cy="130"
            r="56"
            stroke="#111315"
            strokeWidth="1"
            strokeDasharray="16 6"
            opacity="0.45"
          />
          <circle cx="180" cy="52" r="2.5" fill="#111315" />
          <circle cx="180" cy="208" r="2.5" fill="#111315" />
        </g>

        {/* Left & Right { } Code Brackets */}
        <g stroke="#111315" strokeLinecap="round" strokeLinejoin="round">
          {/* Faint offset echo */}
          <path
            d="M72 62 C58 62 56 72 56 88 L56 114 C56 124 50 130 42 132 C50 134 56 140 56 150 L56 176 C56 192 58 202 72 202"
            strokeWidth="4"
            opacity="0.16"
          />
          <path
            d="M296 62 C310 62 312 72 312 88 L312 114 C312 124 318 130 326 132 C318 134 312 140 312 150 L312 176 C312 192 310 202 296 202"
            strokeWidth="4"
            opacity="0.16"
          />
          {/* Crisp primary { } brackets */}
          <path
            d="M68 58 C54 58 52 68 52 84 L52 110 C52 120 46 126 38 128 C46 130 52 136 52 146 L52 172 C52 188 54 198 68 198"
            strokeWidth="4.2"
          />
          <path
            d="M292 58 C306 58 308 68 308 84 L308 110 C308 120 314 126 322 128 C314 130 308 136 308 146 L308 172 C308 188 306 198 292 198"
            strokeWidth="4.2"
          />
        </g>

        {/* Pop-forward Ink Shadow Behind Monolith & Tome */}
        <path
          d="M144 50 H226 V154 L286 164 L290 210 L186 226 L86 210 L90 164 L144 154 Z"
          fill="#111315"
          opacity="0.22"
        />

        {/* Ink-Shaded Monolith Slab Rising Behind Open Tome */}
        <g>
          <rect
            x="136"
            y="42"
            width="88"
            height="126"
            fill="#111315"
            stroke="#111315"
            strokeWidth="2"
          />
          {/* Right-side ink hatch facet for 3D monolith volume */}
          <rect x="206" y="44" width="16" height="122" fill="#FAF9F6" />
          <g stroke="#111315" strokeWidth="1.2">
            <line x1="206" y1="54" x2="222" y2="48" />
            <line x1="206" y1="64" x2="222" y2="58" />
            <line x1="206" y1="74" x2="222" y2="68" />
            <line x1="206" y1="84" x2="222" y2="78" />
            <line x1="206" y1="94" x2="222" y2="88" />
            <line x1="206" y1="104" x2="222" y2="98" />
            <line x1="206" y1="114" x2="222" y2="108" />
            <line x1="206" y1="124" x2="222" y2="118" />
            <line x1="206" y1="134" x2="222" y2="128" />
          </g>

          {/* Stamped BCA Plaque */}
          <rect
            x="144"
            y="58"
            width="56"
            height="34"
            fill="#FAF9F6"
            stroke="#FAF9F6"
            strokeWidth="1"
          />
          <rect
            x="146"
            y="60"
            width="52"
            height="30"
            fill="#FAF9F6"
            stroke="#111315"
            strokeWidth="1.5"
          />
          <text
            x="172"
            y="81"
            textAnchor="middle"
            fill="#111315"
            fontSize="17"
            fontWeight="800"
            letterSpacing="2.5"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            BCA
          </text>

          {/* Subtle monolith ink engraving lines */}
          <line
            x1="150"
            y1="104"
            x2="194"
            y2="104"
            stroke="#FAF9F6"
            strokeWidth="1.5"
            opacity="0.7"
          />
          <line
            x1="158"
            y1="112"
            x2="186"
            y2="112"
            stroke="#FAF9F6"
            strokeWidth="1"
            opacity="0.45"
          />
        </g>

        {/* Open Hardcover Tome (Foreground Pop) */}
        <g>
          {/* Hardcover outer binding */}
          <path
            d="M84 152 L180 166 L276 152 L282 204 L180 220 L78 204 Z"
            fill="#111315"
          />
          {/* Left Open Page Block */}
          <path
            d="M92 142 C124 136 154 142 180 156 L180 206 C152 194 122 190 88 196 Z"
            fill="#FAF9F6"
            stroke="#111315"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Right Open Page Block */}
          <path
            d="M268 142 C236 136 206 142 180 156 L180 206 C208 194 238 190 272 196 Z"
            fill="#FFFFFF"
            stroke="#111315"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Page Edge Layers & Ink Shading */}
          <path
            d="M90 196 L180 206 L270 196 L272 201 L180 212 L88 201 Z"
            fill="#FAF9F6"
            stroke="#111315"
            strokeWidth="1.2"
          />
          {/* Left page ink text lines */}
          <g stroke="#111315" strokeWidth="1.4" opacity="0.55">
            <line x1="106" y1="156" x2="164" y2="162" />
            <line x1="104" y1="166" x2="164" y2="172" />
            <line x1="102" y1="176" x2="150" y2="181" />
          </g>
          {/* Right page ink hatching shading */}
          <g stroke="#111315" strokeWidth="1.1" opacity="0.4">
            <line x1="194" y1="162" x2="254" y2="156" />
            <line x1="194" y1="172" x2="256" y2="166" />
            <line x1="194" y1="182" x2="244" y2="177" />
            <line x1="184" y1="158" x2="184" y2="204" />
            <line x1="188" y1="160" x2="188" y2="202" />
          </g>
          {/* Center Spine Ribbon Bookmark */}
          <path
            d="M176 206 L180 202 L184 206 L184 228 L180 222 L176 228 Z"
            fill="#111315"
          />
        </g>
      </svg>
    );
  }

  // Default: rp-2 / art-card-3 — Abstract Manga Perspective Horizon & Bamboo
  return (
    <svg
      viewBox="0 0 360 260"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <rect width="360" height="260" fill="#FFFFFF" />
      <circle cx="180" cy="94" r="38" fill="#111315" />
      <path
        d="M0 260 L0 190 L95 148 L185 186 L280 132 L360 176 L360 260 Z"
        fill="#111315"
        opacity="0.18"
      />
      <path
        d="M0 260 L0 215 L120 178 L215 210 L360 165 L360 260 Z"
        fill="#111315"
      />
      <path
        d="M68 232 Q98 148 134 94 M92 232 Q118 164 148 118"
        stroke="#111315"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MangaArtwork({
  src,
  alt,
  variant,
  hasAsset = false,
  containImage = false,
  colorful = false,
  priority = false,
  fetchPriority,
  sizes = "(max-width: 768px) 90vw, 50vw",
  className = "",
}: MangaArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const toneClass = colorful ? "" : "grayscale contrast-[1.15]";
  const dims = IMAGE_DIMENSIONS[src] ?? { width: 1200, height: 800 };

  if (hasAsset && !imgFailed) {
    return (
      <Image
        src={src}
        alt={alt}
        width={dims.width}
        height={dims.height}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
        sizes={sizes}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onError={() => setImgFailed(true)}
        className={`h-full w-full select-none ${
          containImage ? "object-contain" : "object-cover"
        } ${toneClass} ${className}`}
      />
    );
  }

  return (
    <div className={`h-full w-full ${toneClass} ${className}`}>
      <MonochromeMangaVector variant={variant} />
    </div>
  );
}

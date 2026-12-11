"use client";

import React, { useState } from "react";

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

  // Default: rp-2 / art-card-3 / work-03 — Abstract Manga Perspective Horizon & Bamboo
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
  className = "",
}: MangaArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const toneClass = colorful ? "" : "grayscale contrast-[1.15]";

  if (hasAsset && !imgFailed) {
    return (
      <img
        src={src}
        alt={alt}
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

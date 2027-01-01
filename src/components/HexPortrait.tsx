"use client";

import React from "react";

interface HexPortraitProps {
  src: string;
  alt: string;
  badge: string;
  accent?: "green" | "amber" | "dark";
}

export function HexPortrait({ src, alt, badge, accent = "green" }: HexPortraitProps) {
  const clipId = `hex-clip-${badge.replace(/[^a-zA-Z0-9]/g, "")}`;
  const ringColor =
    accent === "amber" ? "#d97706" : accent === "dark" ? "#09452C" : "#0DA86B";
  const badgeStyle =
    accent === "amber"
      ? "bg-[#fffbeb] text-[#92400e] border-[#fcd34d]"
      : accent === "dark"
      ? "bg-[#09452C] text-[#ecfdf5] border-[#0DA86B]/50"
      : "bg-[#dcfce7] text-[#09452C] border-[#86efac]";

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <div className="relative w-[270px] h-[300px] sm:w-[310px] sm:h-[345px] drop-shadow-md">
        <svg viewBox="0 0 300 336" className="w-full h-full" role="img" aria-label={alt}>
          <defs>
            <clipPath id={clipId}>
              <polygon points="150,12 282,88 282,248 150,324 18,248 18,88" />
            </clipPath>
          </defs>
          <polygon
            points="150,4 290,84 290,252 150,332 10,252 10,84"
            fill="none"
            stroke={ringColor}
            strokeWidth="3"
            strokeOpacity="0.45"
          />
          <image
            href={src}
            width="300"
            height="336"
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
        </svg>
      </div>
      <span
        className={`-mt-4 z-10 font-mono-code text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border shadow-xs ${badgeStyle}`}
      >
        {badge}
      </span>
    </div>
  );
}

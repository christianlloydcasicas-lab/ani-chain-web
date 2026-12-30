import React from "react";

export function AniLogoMark({
  className = "w-9 h-9",
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "inverse";
}) {
  const primaryColor = variant === "inverse" ? "#FFFFFF" : "#09452C";
  const secondaryColor = variant === "inverse" ? "#A7F3D0" : "#0DA86B";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      aria-label="AniChain Logo"
    >
      {/* Top-left hexagonal bracket */}
      <path
        d="M18 46V27L50 9L62 16"
        stroke={secondaryColor}
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-right hexagonal bracket */}
      <path
        d="M82 54V73L50 91L38 84"
        stroke={primaryColor}
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-left leaf */}
      <path
        d="M18 82V59C18 48.5 26.5 40 37 40H46V63C46 73.5 37.5 82 27 82H18Z"
        stroke={secondaryColor}
        strokeWidth="8.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 82L37 63"
        stroke={secondaryColor}
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Top-right leaf */}
      <path
        d="M82 18V41C82 51.5 73.5 60 63 60H54V37C54 26.5 62.5 18 73 18H82Z"
        stroke={primaryColor}
        strokeWidth="8.5"
        strokeLinejoin="round"
      />
      <path
        d="M82 18L63 37"
        stroke={secondaryColor}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

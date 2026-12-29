import React from "react";

export function AniLogoMark({
  className = "w-[34px] h-[34px]",
}: {
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[9px] bg-[#16422c] border border-[#34d399]/35 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://w3.org"
        className="w-[62%] h-[62%]"
      >
        {/* Left crescent / husk curve */}
        <path
          d="M32 8C21.5 14.5 16 23.5 16 32C16 40.5 21.5 49.5 32 56C25.5 49.5 22.5 40.5 22.5 32C22.5 23.5 25.5 14.5 32 8Z"
          fill="#ffffff"
        />
        {/* Inner grain crease */}
        <path
          d="M31.5 12.5C27.5 18.5 25.8 25.2 25.8 32C25.8 38.8 27.5 45.5 31.5 51.5C29.5 45.2 28.6 38.6 28.6 32C28.6 25.4 29.5 18.8 31.5 12.5Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />
        {/* Right solid grain half */}
        <path
          d="M32 8C42.5 14.5 48 23.5 48 32C48 40.5 42.5 49.5 32 56C34.2 48.5 35.2 40.2 35.2 32C35.2 23.8 34.2 15.5 32 8Z"
          fill="#ffffff"
        />
      </svg>
    </span>
  );
}

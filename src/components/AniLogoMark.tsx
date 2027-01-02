import React from "react";

export interface AniLogoMarkProps {
  className?: string;
  variant?: "default" | "inverse";
  mode?: "wordmark" | "icon";
}

export function AniLogoMark({
  className = "h-11 w-40",
  variant = "default",
  mode = "wordmark",
}: AniLogoMarkProps) {
  const isInverse = variant === "inverse";

  if (mode === "icon") {
    return (
      <span
        className={
          "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg " +
          (isInverse ? "bg-white p-0.5 " : "") +
          className
        }
      >
        <img
          src="/ani-logo.png"
          alt="AniChain"
          className={
            "h-full w-full scale-[1.85] object-contain select-none " +
            (isInverse ? "" : "mix-blend-multiply")
          }
        />
      </span>
    );
  }

  return (
    <span
      className={
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden " +
        (isInverse ? "rounded-lg bg-white px-2.5 py-1 " : "") +
        className
      }
    >
      <img
        src="/ani-wordmark.png"
        alt="AniChain — Verified Harvests • Unlocked Capital"
        className={
          "h-full w-full scale-[1.68] object-contain select-none " +
          (isInverse ? "" : "mix-blend-multiply")
        }
      />
    </span>
  );
}

export default AniLogoMark;

import React from "react";

export interface AniLogoMarkProps {
  className?: string;
  variant?: "default" | "inverse";
}

export function AniLogoMark({
  className = "w-8 h-8",
  variant = "default",
}: AniLogoMarkProps) {
  const isInverse = variant === "inverse";

  const topBracket = isInverse ? "#34d399" : "#00875a";
  const bottomBracket = isInverse ? "#a7f3d0" : "#0b3d28";
  const leftLeafLight = isInverse ? "#6ee7b7" : "#00a86b";
  const leftLeafDark = isInverse ? "#10b981" : "#008253";
  const rightLeafLight = isInverse ? "#34d399" : "#009963";
  const rightLeafDark = isInverse ? "#059669" : "#007348";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://w3.org"
      className={className}
      aria-label="AniChain Logo"
    >
      {/* Top-Left Hexagonal Frame Arm */}
      <path
        d="M24 58V35L59 15L67 19.8L35 38.2V51.6L24 58Z"
        fill={topBracket}
      />

      {/* Bottom-Right Hexagonal Frame Arm */}
      <path
        d="M96 62V85L61 105L53 100.2L85 81.8V68.4L96 62Z"
        fill={bottomBracket}
      />

      {/* Bottom-Left Leaf (Upper-Left Half) */}
      <path
        d="M24 96V70C24 54.5 36.5 42 52 42H55V53H52C42.6 53 35 60.6 35 70V85L24 96Z"
        fill={leftLeafLight}
      />

      {/* Bottom-Left Leaf (Lower-Right Half) */}
      <path
        d="M24 96H50C65.5 96 78 83.5 78 68V65H67V68C67 77.4 59.4 85 50 85H35L24 96Z"
        fill={leftLeafDark}
      />

      {/* Bottom-Left Leaf Central Vein */}
      <path
        d="M29.5 90.5L55 65"
        stroke={leftLeafLight}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Top-Right Leaf (Lower-Right Half) */}
      <path
        d="M96 24V50C96 65.5 83.5 78 68 78H65V67H68C77.4 67 85 59.4 85 50V35L96 24Z"
        fill={rightLeafLight}
      />

      {/* Top-Right Leaf (Upper-Left Half) */}
      <path
        d="M96 24H70C54.5 24 42 36.5 42 52V55H53V52C53 42.6 60.6 35 70 35H85L96 24Z"
        fill={rightLeafDark}
      />

      {/* Top-Right Leaf Central Vein */}
      <path
        d="M90.5 29.5L65 55"
        stroke={rightLeafLight}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default AniLogoMark;

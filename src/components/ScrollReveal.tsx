"use client";

import React, { useEffect, useRef, useState } from "react";

export function ScrollReveal({
  children,
  className = "",
  keepVisibleAfterEnter = false,
}: {
  children: React.ReactNode;
  className?: string;
  keepVisibleAfterEnter?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "below" | "above">("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateVisibility = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (keepVisibleAfterEnter && rect.top < vh * 0.88) {
        setState("visible");
        return;
      }

      if (rect.top > vh * 0.88) {
        setState("below");
      } else if (rect.bottom < vh * 0.14) {
        setState("above");
      } else {
        setState("visible");
      }
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [keepVisibleAfterEnter]);

  const stateClasses =
    state === "visible"
      ? "opacity-100 translate-y-0"
      : state === "below"
      ? "opacity-0 translate-y-7"
      : "opacity-35 -translate-y-4";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${stateClasses} ${className}`}
    >
      {children}
    </div>
  );
}

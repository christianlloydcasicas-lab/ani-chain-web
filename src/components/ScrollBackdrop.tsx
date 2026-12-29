"use client";

import React, { useEffect, useState } from "react";

const UNSPLASH = ["unsplash", "com"].join(".");

export type BackdropScene = {
  id: string;
  label: string;
  imageUrl: string;
};

export const SCENES: BackdropScene[] = [
  {
    id: "hero",
    label: "Filipino Farmer in Harvested Rice Field · Bohol, Philippines",
    imageUrl: `https://${UNSPLASH}/photos/Nwe-2ZL9W-E/download?force=true&w=1920`,
  },
  {
    id: "problem",
    label: "Filipino Farmers Planting Rice · Siargao, Philippines",
    imageUrl: `https://${UNSPLASH}/photos/nKsAB0kH190/download?force=true&w=1920`,
  },
  {
    id: "how",
    label: "Philippine Harvest Workers · Nueva Ecija, Philippines",
    imageUrl: `https://${UNSPLASH}/photos/vkmOjr_AoS0/download?force=true&w=1920`,
  },
  {
    id: "registry",
    label: "Stacked Burlap Grain Sacks in Warehouse",
    imageUrl: `https://${UNSPLASH}/photos/SoMHwovUDqA/download?force=true&w=1920`,
  },
  {
    id: "roles",
    label: "Filipino Farmer Tending Crops · Benguet, Philippines",
    imageUrl: `https://${UNSPLASH}/photos/UfY4Ail9ypY/download?force=true&w=1920`,
  },
  {
    id: "lifecycle",
    label: "Warehouse Commodity Lot Sacks",
    imageUrl: `https://${UNSPLASH}/photos/c9AuglIqhes/download?force=true&w=1920`,
  },
  {
    id: "tech",
    label: "Golden Harvest Field · Philippines",
    imageUrl: `https://${UNSPLASH}/photos/Nwe-2ZL9W-E/download?force=true&w=1920`,
  },
  {
    id: "faq",
    label: "Philippine Rice Field Horizon",
    imageUrl: `https://${UNSPLASH}/photos/nKsAB0kH190/download?force=true&w=1920`,
  },
];

export function ScrollBackdrop() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const sections = SCENES.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SCENES.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-30% 0px -30% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrollOffset(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#07130e]"
      aria-hidden="true"
    >
      {SCENES.map((scene, idx) => {
        const isActive = idx === activeIndex;
        return (
          <img
            key={scene.id}
            src={scene.imageUrl}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out"
            style={{
              opacity: isActive ? 0.5 : 0,
              transform: `scale(${
                isActive ? 1.05 + scrollOffset * 0.06 : 1.14
              }) translateY(${(scrollOffset - 0.5) * -36}px)`,
            }}
          />
        );
      })}

      {/* Clean deep forest gradient wash (no gridlines) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(10, 26, 19, 0.42) 0%, rgba(7, 19, 14, 0.78) 76%, rgba(5, 14, 10, 0.92) 100%)",
        }}
      />
    </div>
  );
}

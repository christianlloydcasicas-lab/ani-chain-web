"use client";

import React, { useEffect, useState } from "react";

const UNSPLASH_CDN = ["https:/", "https://unsplash.com"].join("/");
const PARAMS = "?auto=format&fit=crop&w=1920&q=80";

export type BackdropScene = {
  id: string;
  label: string;
  imageUrl: string;
};

export const SCENES: BackdropScene[] = [
  {
    id: "hero",
    label: "Southeast Asian Rice Terraces & Harvest",
    imageUrl: `${UNSPLASH_CDN}/photo-1500382017468-9049fed747ef${PARAMS}`,
  },
  {
    id: "problem",
    label: "Smallholder Rice Farmers in the Field",
    imageUrl: `${UNSPLASH_CDN}/photo-1530836369250-ef72a3f5cda8${PARAMS}`,
  },
  {
    id: "how",
    label: "Golden Yellow Corn Harvest",
    imageUrl: `${UNSPLASH_CDN}/photo-1551754655-cd27e38d2076${PARAMS}`,
  },
  {
    id: "registry",
    label: "Grain Silos & Cooperative Storage",
    imageUrl: `${UNSPLASH_CDN}/photo-1586771107445-d3ca888129ff${PARAMS}`,
  },
  {
    id: "roles",
    label: "Harvested Grain Sacks & Logistics",
    imageUrl: `${UNSPLASH_CDN}/photo-1574943320219-553eb213f72d${PARAMS}`,
  },
  {
    id: "lifecycle",
    label: "Warehouse & Supply Chain Operations",
    imageUrl: `${UNSPLASH_CDN}/photo-1595855759920-86582396756a${PARAMS}`,
  },
  {
    id: "tech",
    label: "Irrigated Farmland & Agricultural Infrastructure",
    imageUrl: `${UNSPLASH_CDN}/photo-1523348837708-15d4a09cfac2${PARAMS}`,
  },
  {
    id: "faq",
    label: "Cagayan Valley Green Fields at Dusk",
    imageUrl: `${UNSPLASH_CDN}/photo-1464226184884-fa280b87c399${PARAMS}`,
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
              opacity: isActive ? 0.45 : 0,
              transform: `scale(${
                isActive ? 1.05 + scrollOffset * 0.06 : 1.14
              }) translateY(${(scrollOffset - 0.5) * -36}px)`,
            }}
          />
        );
      })}

      {/* Deep forest tint & radial vignette so white & emerald text stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 22%, rgba(11, 29, 21, 0.42) 0%, rgba(7, 19, 14, 0.78) 76%, rgba(5, 14, 10, 0.92) 100%)",
        }}
      />

      {/* Subtle emerald grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #34d399 1px, transparent 1px), linear-gradient(to bottom, #34d399 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}

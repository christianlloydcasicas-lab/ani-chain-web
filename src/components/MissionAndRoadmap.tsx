"use client";

import React, { useState } from "react";
import MissionTab from "./mission/MissionTab";
import RoadmapTab from "./mission/RoadmapTab";
import ExpansionTab from "./mission/ExpansionTab";

export default function MissionAndRoadmap() {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<
    "mission" | "roadmap" | "expansion"
  >("expansion");

  const getTabClass = (tab: "mission" | "roadmap" | "expansion") =>
    "rounded-md px-3 py-1.5 text-xs font-semibold transition " +
    (activeTab === tab
      ? "bg-[#0b1f16] text-[#eef6f1] shadow-xs"
      : "text-[#365343] hover:text-[#0b1f16]");

  return (
    <div className="rounded-2xl border border-[#1e3a2e]/15 bg-white/90 shadow-sm backdrop-blur-xs">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1e3a2e]/12 px-6 py-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#059669]" />
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
              Protocol Overview · Act No. 2137 &amp; RA 11057
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0b1f16]">
            Mission, Roadmap &amp; Philippine Expansion
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {isOpen && (
            <div className="inline-flex rounded-lg border border-[#1e3a2e]/15 bg-[#f2f7f4] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("mission")}
                className={getTabClass("mission")}
              >
                Our Mission
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("roadmap")}
                className={getTabClass("roadmap")}
              >
                Product Roadmap
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("expansion")}
                className={getTabClass("expansion")}
              >
                Regional Expansion
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="font-mono-code rounded-lg border border-[#1e3a2e]/20 px-3 py-1.5 text-xs font-medium text-[#365343] transition hover:bg-[#f2f7f4]"
          >
            {isOpen ? "Collapse" : "Expand"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="p-6">
          {activeTab === "mission" ? <MissionTab /> : null}
          {activeTab === "roadmap" ? <RoadmapTab /> : null}
          {activeTab === "expansion" ? <ExpansionTab /> : null}
        </div>
      )}
    </div>
  );
}

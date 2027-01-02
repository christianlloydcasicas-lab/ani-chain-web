import React from "react";
import { ROADMAP_PHASES } from "./missionData";

export default function RoadmapTab() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {ROADMAP_PHASES.map((item) => (
        <div
          key={item.phase}
          className="flex flex-col justify-between rounded-xl border border-[#1e3a2e]/12 bg-[#fafcfb] p-5"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#059669]">
                {item.phase}
              </span>
              <span
                className={
                  "font-mono-code rounded-full border px-2.5 py-0.5 text-[11px] font-semibold " +
                  item.statusStyle
                }
              >
                {item.status}
              </span>
            </div>
            <h3 className="mt-2 font-display text-base font-bold text-[#0b1f16]">
              {item.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#365343]">
              {item.description}
            </p>
          </div>

          <div className="mt-4 border-t border-[#1e3a2e]/10 pt-3">
            <p className="text-xs leading-relaxed text-[#365343]">
              <span className="font-semibold text-[#0b1f16]">
                Why it matters:{" "}
              </span>
              {item.impact}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

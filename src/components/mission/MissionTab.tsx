import React from "react";
import { PILLARS } from "./missionData";

export default function MissionTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#059669]/25 bg-[#f2f7f4] p-5">
        <p className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#059669]">
          Verified harvests. Unlocked rural capital.
        </p>
        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#365343]">
          AniChain builds digital collateral infrastructure for Philippine
          agriculture—turning stored{" "}
          <span className="font-semibold text-[#0b1f16]">
            Palay, Yellow Corn, and White Corn
          </span>{" "}
          into verifiable{" "}
          <span className="font-semibold text-[#0b1f16]">
            Digital Quedans
          </span>{" "}
          on Base. By eliminating paper receipt fraud and manual underwriting
          delays, we help rural banks lend with confidence so smallholder
          farmers never have to sell at predatory harvest-time prices.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="flex flex-col justify-between rounded-xl border border-[#1e3a2e]/12 bg-[#fafcfb] p-5"
          >
            <div>
              <span className="font-mono-code inline-block rounded bg-[#059669]/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#065f46]">
                {pillar.badge}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#0b1f16]">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#365343]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

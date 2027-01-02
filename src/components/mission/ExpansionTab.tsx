"use client";

import React, { useEffect, useState } from "react";
import { createPublicClient, fallback, http } from "viem";
import { baseSepolia } from "viem/chains";
import {
  ANIRECEIPT_ABI,
  ANIRECEIPT_ADDRESS,
  EXPANSION_REGIONS,
} from "./missionData";
import PhilippineExpansionMap from "./PhilippineExpansionMap";

const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: fallback([
    http("https://base.org"),
    http("https://publicnode.com"),
  ]),
});

export default function ExpansionTab() {
  const [selectedRegionId, setSelectedRegionId] = useState<string>("region-02");
  const [cropFilter, setCropFilter] = useState<"palay" | "corn">("palay");
  const [liveMintedCount, setLiveMintedCount] = useState<number>(3);

  useEffect(() => {
    let active = true;
    publicClient
      .readContract({
        address: ANIRECEIPT_ADDRESS,
        abi: ANIRECEIPT_ABI,
        functionName: "nextReceiptId",
      })
      .then((nextId) => {
        if (active && typeof nextId === "bigint" && nextId > BigInt(1)) {
          setLiveMintedCount(Number(nextId - BigInt(1)));
        }
      })
      .catch(() => {
        // Keep fallback count if RPC is temporarily unreachable
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedRegion =
    EXPANSION_REGIONS.find((r) => r.id === selectedRegionId) ||
    EXPANSION_REGIONS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <PhilippineExpansionMap
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegionId}
        />
      </div>

      <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
        {/* Stage Pills */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {EXPANSION_REGIONS.map((region) => {
            const active = region.id === selectedRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setSelectedRegionId(region.id)}
                className={
                  "rounded-lg border p-2.5 text-left transition " +
                  (active
                    ? "border-[#059669] bg-[#f2f7f4] shadow-xs"
                    : "border-[#1e3a2e]/12 bg-[#fafcfb] hover:border-[#059669]/40")
                }
              >
                <div className="font-mono-code text-[10px] font-bold text-[#059669]">
                  {region.status}
                </div>
                <div className="mt-0.5 truncate text-xs font-bold text-[#0b1f16]">
                  {region.shortName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Region Card */}
        <div className="flex-1 rounded-xl border border-[#1e3a2e]/15 bg-[#fafcfb] p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1e3a2e]/10 pb-4">
            <div>
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                {selectedRegion.stage} · {selectedRegion.timeline}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#0b1f16]">
                {selectedRegion.regionName}
              </h3>
              <p className="mt-0.5 text-xs text-[#365343]">
                Target Hubs:{" "}
                <span className="font-semibold text-[#0b1f16]">
                  {selectedRegion.focusProvinces}
                </span>
              </p>
            </div>

            <div className="inline-flex rounded-lg border border-[#1e3a2e]/15 bg-white p-1">
              <button
                type="button"
                onClick={() => setCropFilter("palay")}
                className={
                  "rounded px-2.5 py-1 text-xs font-semibold transition " +
                  (cropFilter === "palay"
                    ? "bg-[#059669] text-white"
                    : "text-[#365343] hover:text-[#0b1f16]")
                }
              >
                2026 Palay Data
              </button>
              <button
                type="button"
                onClick={() => setCropFilter("corn")}
                className={
                  "rounded px-2.5 py-1 text-xs font-semibold transition " +
                  (cropFilter === "corn"
                    ? "bg-[#059669] text-white"
                    : "text-[#365343] hover:text-[#0b1f16]")
                }
              >
                2026 Corn Data
              </button>
            </div>
          </div>

          {selectedRegion.id === "region-02" && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-[#059669]" />
                <span className="font-mono-code text-xs font-semibold text-[#065f46]">
                  LIVE BASE SEPOLIA TELEMETRY (CDA-ISABELA-001)
                </span>
              </div>
              <span className="font-mono-code text-xs font-bold text-[#0b1f16]">
                {liveMintedCount} Digital Quedans On-Chain
              </span>
            </div>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#1e3a2e]/10 bg-white p-3.5">
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#365343]">
                {cropFilter === "palay"
                  ? "2026 PSA Palay Output"
                  : "2026 PSA Corn Output"}
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#0b1f16]">
                {cropFilter === "palay"
                  ? selectedRegion.palay2026.volume
                  : selectedRegion.corn2026.volume}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#059669]">
                {cropFilter === "palay"
                  ? selectedRegion.palay2026.headline
                  : selectedRegion.corn2026.headline}
              </p>
            </div>

            <div className="rounded-lg border border-[#1e3a2e]/10 bg-white p-3.5">
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#365343]">
                {cropFilter === "palay"
                  ? "Yield & National Standing"
                  : "Crop Mix & Standing"}
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#0b1f16]">
                {cropFilter === "palay"
                  ? selectedRegion.palay2026.yieldHa
                  : selectedRegion.corn2026.mix}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#365343]">
                {cropFilter === "palay"
                  ? selectedRegion.palay2026.nationalRank
                  : selectedRegion.corn2026.nationalRank}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-[#1e3a2e]/10 bg-[#f2f7f4] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-[11px] font-bold text-[#0b1f16]">
                Why This Region Next:
              </span>
              <span className="font-mono-code rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-[#065f46]">
                Target: {selectedRegion.targetCoops}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#365343]">
              {selectedRegion.catalyst}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

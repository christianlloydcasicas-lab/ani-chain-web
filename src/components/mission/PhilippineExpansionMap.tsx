import React from "react";
import { EXPANSION_REGIONS, RegionNode } from "./missionData";

interface PhilippineExpansionMapProps {
  selectedRegion: RegionNode;
  onSelectRegion: (id: string) => void;
}

export default function PhilippineExpansionMap({
  selectedRegion,
  onSelectRegion,
}: PhilippineExpansionMapProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-[#1e3a2e]/15 bg-[#f2f7f4] p-4">
      <div className="flex items-center justify-between border-b border-[#1e3a2e]/12 pb-3">
        <div>
          <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#059669]">
            Administrative Regions Map
          </p>
          <p className="text-xs text-[#365343]">
            Select a Region to Inspect 2026 PSA Harvests
          </p>
        </div>
        <span className="font-mono-code rounded border border-[#059669]/30 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#065f46]">
          PSA 2026
        </span>
      </div>

      {/* 1:1 Aspect Container Matching Ultimaps 1024x1024 Regional Map */}
      <div className="relative my-3 mx-auto aspect-square w-full max-w-[350px] overflow-hidden rounded-xl border border-[#1e3a2e]/15 bg-white shadow-xs">
        <img
          src="/maps/philippines-regions.png"
          alt="Blank Political Map of the Philippines Divided into Administrative Regions"
          className="h-full w-full object-contain select-none pointer-events-none"
        />

        {/* Interactive Regional Overlay Layer */}
        <svg
          viewBox="0 0 1000 1000"
          className="absolute inset-0 h-full w-full select-none"
          role="img"
          aria-label="Interactive Regional Expansion Pins"
        >
          {/* Expansion Corridor Path */}
          <polyline
            points="492,232 438,336 676,775 678,868"
            fill="none"
            stroke="#059669"
            strokeWidth="5"
            strokeDasharray="12 10"
            opacity="0.75"
          />

          {EXPANSION_REGIONS.map((region) => {
            const isSelected = region.id === selectedRegion.id;
            const isLive = region.id === "region-02";
            const placeLeft = region.cx > 600;
            const labelX = region.cx + (placeLeft ? -28 : 28);
            const labelAnchor = placeLeft ? "end" : "start";

            return (
              <g
                key={region.id}
                onClick={() => onSelectRegion(region.id)}
                className="cursor-pointer"
              >
                {/* Outer Pulse Halo */}
                {(isSelected || isLive) && (
                  <circle
                    cx={region.cx}
                    cy={region.cy}
                    r={isSelected ? 42 : 30}
                    fill={isLive ? "#059669" : "#d97706"}
                    opacity={isSelected ? 0.25 : 0.16}
                  />
                )}

                {/* Pin Circle */}
                <circle
                  cx={region.cx}
                  cy={region.cy}
                  r={isSelected ? 20 : 15}
                  fill={
                    isSelected ? "#059669" : isLive ? "#10b981" : "#f59e0b"
                  }
                  stroke="#ffffff"
                  strokeWidth="5"
                />

                {/* High-Contrast Pill Label */}
                <rect
                  x={placeLeft ? labelX - 245 : labelX - 10}
                  y={region.cy - 22}
                  width="255"
                  height="42"
                  rx="10"
                  fill={isSelected ? "#0b1f16" : "#ffffff"}
                  stroke={isSelected ? "#059669" : "#1e3a2e"}
                  strokeWidth="2.5"
                  opacity="0.96"
                />
                <text
                  x={placeLeft ? labelX - 18 : labelX + 6}
                  y={region.cy + 6}
                  textAnchor={labelAnchor}
                  fontSize="24"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill={isSelected ? "#ffffff" : "#0b1f16"}
                >
                  {region.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1e3a2e]/12 pt-3 text-[11px] text-[#365343]">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#10b981]" />
          <span>Beachhead Pilot (Live)</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
          <span>2027–2028 Expansion Waves</span>
        </div>
      </div>
    </div>
  );
}

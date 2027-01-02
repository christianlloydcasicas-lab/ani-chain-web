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
    <div className="flex flex-col justify-between rounded-xl border border-[#1e3a2e]/15 bg-[#0b1f16] p-4 text-[#eef6f1]">
      <div className="flex items-center justify-between border-b border-[#1e3a2e] pb-3">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#34d399]">
            Interactive Grain Corridor Map
          </p>
          <p className="text-xs text-[#8fa89b]">
            Click a Region to Inspect 2026 PSA Data
          </p>
        </div>
        <span className="font-mono-code rounded border border-[#34d399]/30 bg-[#34d399]/10 px-2 py-0.5 text-[10px] text-[#34d399]">
          PSA 2026
        </span>
      </div>

      <div className="my-2 flex items-center justify-center">
        <svg
          viewBox="0 0 340 420"
          className="h-[340px] w-full max-w-[300px] select-none"
          role="img"
          aria-label="Philippine Regional Expansion Map"
        >
          <g stroke="#1e3a2e" strokeWidth="0.6" strokeDasharray="3 3">
            <line x1="20" y1="80" x2="320" y2="80" />
            <line x1="20" y1="160" x2="320" y2="160" />
            <line x1="20" y1="240" x2="320" y2="240" />
            <line x1="20" y1="320" x2="320" y2="320" />
            <line x1="110" y1="20" x2="110" y2="400" />
            <line x1="220" y1="20" x2="220" y2="400" />
          </g>

          <g fill="#163527" stroke="#2d5a44" strokeWidth="1.2">
            {/* Luzon */}
            <path d="M142,42 L182,45 L192,88 L178,136 L166,158 L188,176 L208,192 L196,204 L170,185 L146,166 L132,148 L134,112 L138,72 Z" />
            {/* Mindoro */}
            <path d="M132,176 L148,182 L152,204 L136,202 Z" />
            {/* Palawan */}
            <path d="M68,236 L112,202 L120,210 L76,248 Z" />
            {/* Panay & Negros */}
            <path d="M168,222 L188,222 L186,244 L166,242 Z" />
            <path d="M192,238 L206,238 L202,272 L188,268 Z" />
            {/* Cebu, Bohol, Leyte, Samar */}
            <path d="M210,236 L218,236 L214,270 L206,268 Z" />
            <path d="M222,256 L236,256 L234,268 L220,268 Z" />
            <path d="M234,218 L246,220 L244,250 L232,248 Z" />
            <path d="M238,192 L262,196 L258,222 L238,218 Z" />
            {/* Mindanao */}
            <path d="M212,292 L274,288 L286,326 L272,368 L242,382 L218,366 L194,358 L182,344 L204,326 Z" />
          </g>

          <path
            d="M175,76 L144,132 L242,312 L238,356"
            fill="none"
            stroke="#34d399"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.7"
          />

          {EXPANSION_REGIONS.map((region) => {
            const isSelected = region.id === selectedRegion.id;
            const isLive = region.id === "region-02";
            const labelX = region.cx + (region.cx > 200 ? -10 : 11);
            const labelAnchor = region.cx > 200 ? "end" : "start";

            return (
              <g
                key={region.id}
                onClick={() => onSelectRegion(region.id)}
                className="cursor-pointer"
              >
                {(isSelected || isLive) && (
                  <circle
                    cx={region.cx}
                    cy={region.cy}
                    r={isSelected ? 16 : 12}
                    fill={isLive ? "#34d399" : "#fbbf24"}
                    opacity={isSelected ? 0.28 : 0.16}
                  />
                )}
                <circle
                  cx={region.cx}
                  cy={region.cy}
                  r={isSelected ? 7.5 : 5.5}
                  fill={
                    isSelected ? "#34d399" : isLive ? "#10b981" : "#f59e0b"
                  }
                  stroke="#0b1f16"
                  strokeWidth="2"
                />
                <text
                  x={labelX}
                  y={region.cy + 4}
                  textAnchor={labelAnchor}
                  className="font-mono-code text-[10px] font-bold"
                  fill={isSelected ? "#ffffff" : "#a7f3d0"}
                >
                  {region.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1e3a2e] pt-3 text-[11px] text-[#8fa89b]">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#10b981]" />
          <span>Beachhead Pilot</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
          <span>2027–2028 Expansion Waves</span>
        </div>
      </div>
    </div>
  );
}

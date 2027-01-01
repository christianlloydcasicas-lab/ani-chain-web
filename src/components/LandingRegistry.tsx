"use client";

import React, { useState, useMemo, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { createPublicClient, http } from "viem";
import { baseSepolia } from "viem/chains";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";
import { getQuedanMeta } from "@/lib/quedanMeta";

type ReceiptRow = {
  id: number;
  commodity: string;
  weight: number;
  moisture: number;
  coop: string;
  policy: string;
  status: string;
};

const FALLBACK_RECEIPTS: ReceiptRow[] = [
  { id: 4, commodity: "Yellow Corn", weight: 2500, moisture: 14, coop: "CDA-ISABELA-001", policy: "PCIC-R02-2026-004", status: "REDEEMED" },
  { id: 3, commodity: "White Corn", weight: 4150, moisture: 14, coop: "CDA-ISABELA-001", policy: "PCIC-R02-2026-003", status: "MINTED" },
  { id: 2, commodity: "Palay Rice", weight: 3200, moisture: 13, coop: "CDA-ISABELA-001", policy: "PCIC-R02-2026-002", status: "PLEDGED AS COLLATERAL" },
  { id: 1, commodity: "Yellow Corn", weight: 5000, moisture: 14, coop: "CDA-ISABELA-001", policy: "PCIC-R02-2026-001", status: "MINTED" },
];

const STATUS_MAP: Record<number, string> = {
  0: "NONE",
  1: "MINTED",
  2: "PLEDGED AS COLLATERAL",
  3: "SETTLED",
  4: "REDEEMED",
  5: "IMPAIRED",
};

const STATUS_BADGE: Record<string, string> = {
  MINTED: "bg-[#34d399]/10 text-[#34d399] border-[#34d399]/35",
  "PLEDGED AS COLLATERAL": "bg-[#5cc8f5]/10 text-[#5cc8f5] border-[#5cc8f5]/35",
  SETTLED: "bg-[#5cc8f5]/10 text-[#5cc8f5] border-[#5cc8f5]/35",
  REDEEMED: "bg-[#b18cf5]/10 text-[#b18cf5] border-[#b18cf5]/35",
  IMPAIRED: "bg-[#f5b942]/10 text-[#f5b942] border-[#f5b942]/35",
};

export default function LandingRegistry() {
  const [selectedId, setSelectedId] = useState<number>(3);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [receipts, setReceipts] = useState<ReceiptRow[]>(FALLBACK_RECEIPTS);

  useEffect(() => {
    let cancelled = false;
    async function loadOnChain() {
      try {
        const client = createPublicClient({
          chain: baseSepolia,
          transport: http("https://sepolia.base.org"),
        });
        const ids = [1n, 2n, 3n, 4n, 5n, 6n];
        const results = await Promise.allSettled(
          ids.map((id) =>
            client.readContract({
              ...ANI_RECEIPT_CONFIG,
              functionName: "receipts",
              args: [id],
            })
          )
        );
        const parsed: ReceiptRow[] = [];
        results.forEach((res, idx) => {
          if (res.status === "fulfilled" && res.value) {
            const r = res.value as unknown as Record<string, unknown>;
            const stateNum = Number(r.state ?? r.status ?? 0);
            if (stateNum > 0) {
              parsed.push({
                id: idx + 1,
                commodity: String(r.commodity || "Grain"),
                weight: Number(r.dryWeightKg ?? r.netWeightKg ?? r.weightKg ?? 0),
                moisture: Number(r.moisturePercent ?? r.moisturePct ?? 0),
                coop: String(r.cooperativeId || "CDA-ISABELA-001"),
                policy: String(r.pcicPolicyNumber || `PCIC-R02-2026-00${idx + 1}`),
                status: STATUS_MAP[stateNum] || "MINTED",
              });
            }
          }
        });
        if (!cancelled && parsed.length > 0) {
          setReceipts(parsed.reverse());
        }
      } catch {
        // Keep fallback rows if RPC rate-limits during load
      }
    }
    loadOnChain();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return receipts;
    return receipts.filter((r) => r.status === activeFilter);
  }, [receipts, activeFilter]);

  const selected = useMemo(
    () => receipts.find((r) => r.id === selectedId) || receipts[0],
    [receipts, selectedId]
  );

  const meta = getQuedanMeta(selected?.id, selected?.policy);
  const verifyQuery = `id=${selected?.id ?? 3}&quedan=${encodeURIComponent(meta.paperQuedanNo)}&lien=${encodeURIComponent(meta.warehouseLienPhp)}`;
  const verifyUrl = `https://vercel.app{verifyQuery}`;
  return (
    <div className="bg-[#10241c] border border-[#2a4d3d] rounded-[18px] overflow-hidden shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-[#1e3a2e]">
        <h3 className="font-display text-base font-semibold flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#34d399] live-pulse" />
          Ani Chain Receipt Registry
        </h3>
        <div className="font-mono-code text-[11px] text-[#8fa89b]">
          Contract 0x6ff6…EB74 · Base Sepolia
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-6 py-4 border-b border-[#1e3a2e]">
        {[
          { key: "all", label: "All receipts" },
          { key: "MINTED", label: "Minted" },
          { key: "PLEDGED AS COLLATERAL", label: "Pledged" },
          { key: "REDEEMED", label: "Redeemed" },
        ].map((chip) => (
          <button
            key={chip.key}
            onClick={() => setActiveFilter(chip.key)}
            className={`font-mono-code text-[11.5px] tracking-wide px-3.5 py-1.5 rounded-[7px] border transition-all cursor-pointer ${
              activeFilter === chip.key
                ? "bg-[#34d399]/12 border-[#34d399] text-[#34d399]"
                : "border-[#2a4d3d] text-[#8fa89b] hover:text-[#e8f2ec] hover:border-[#34d399]"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.48fr_0.92fr]">
        <div className="overflow-x-auto border-b lg:border-b-0 lg:border-r border-[#1e3a2e]">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#1e3a2e] text-left font-mono-code text-[10.5px] tracking-widest uppercase text-[#8fa89b]">
                <th className="py-3 px-3 font-medium">ID</th>
                <th className="py-3 px-3 font-medium">Commodity</th>
                <th className="py-3 px-3 font-medium">Weight / Moisture</th>
                <th className="py-3 px-3 font-medium">Cooperative</th>
                <th className="py-3 px-3 font-medium">PCIC Policy</th>
                <th className="py-3 px-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-7 text-center text-[#8fa89b]">
                    No receipts match this filter.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => setSelectedId(r.id)}
                    className={`border-b border-[#1e3a2e]/60 cursor-pointer transition-colors ${
                      r.id === selected?.id ? "bg-[#34d399]/10" : "hover:bg-[#34d399]/5"
                    }`}
                  >
                    <td className="py-3.5 px-3 font-mono-code text-[#34d399] font-semibold whitespace-nowrap">#{r.id}</td>
                    <td className="py-3.5 px-3 font-medium whitespace-nowrap">{r.commodity}</td>
                    <td className="py-3.5 px-3 whitespace-nowrap">{r.weight.toLocaleString()} kg ({r.moisture}%)</td>
                    <td className="py-3.5 px-3 whitespace-nowrap">{r.coop}</td>
                    <td className="py-3.5 px-3 font-mono-code text-[11.5px] text-[#8fa89b] whitespace-nowrap">{r.policy}</td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className={`inline-block px-2.5 py-0.5 rounded-[5px] font-mono-code text-[10px] tracking-wider font-medium border ${STATUS_BADGE[r.status] || STATUS_BADGE.MINTED}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {selected && (
          <div className="p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-mono-code text-xs tracking-widest uppercase text-[#8fa89b]">Receipt inspector</h4>
              <span className="font-mono-code text-xs text-[#34d399] border border-[#34d399]/30 px-2.5 py-1 rounded-md">
                TOKEN #{selected.id}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Commodity</span>
                <b className="text-sm font-medium">{selected.commodity}</b>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Net weight</span>
                <b className="text-sm font-medium">{selected.weight.toLocaleString()} kg</b>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Moisture</span>
                <b className="text-sm font-medium">{selected.moisture}%</b>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Cooperative</span>
                <b className="font-mono-code text-xs font-medium">{selected.coop}</b>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">PCIC policy</span>
                <b className="font-mono-code text-xs font-medium">{selected.policy}</b>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Status</span>
                <span className={`inline-block px-2 py-0.5 rounded-[5px] font-mono-code text-[10px] tracking-wider font-medium border ${STATUS_BADGE[selected.status] || STATUS_BADGE.MINTED}`}>
                  {selected.status}
                </span>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Paper Quedan (Act 2137)</span>
                <b className="font-mono-code text-xs font-medium text-[#f5b942]">{meta.paperQuedanNo}</b>
              </div>
              <div>
                <span className="block font-mono-code text-[10px] tracking-widest uppercase text-[#8fa89b] mb-1">Prior Whse Lien</span>
                <b className="font-mono-code text-xs font-medium text-[#f5b942]">₱{meta.warehouseLienPhp}</b>
              </div>
            </div>

            <div className="bg-[#f4f7f5] text-[#0b1a13] rounded-[10px] p-4 font-mono-code">
              <div className="text-[9.5px] tracking-[0.14em] font-semibold border-b border-dashed border-[#9db3a6] pb-2 mb-3 flex justify-between">
                <span>ANI CHAIN · WAREHOUSE LOT TAG</span>
                <span>#{selected.id}</span>
              </div>
              <div className="flex justify-center mb-3">
                <div className="p-2 bg-white rounded-md border border-[#c3d2c8]">
                  <QRCodeSVG value={verifyUrl} size={76} fgColor="#0b1a13" bgColor="#ffffff" />
                </div>
              </div>
              <div className="flex justify-between text-[10.5px] py-1 border-b border-dotted border-[#c3d2c8]">
                <span className="text-[#5c7266]">COOPERATIVE</span><b>{selected.coop}</b>
              </div>
              <div className="flex justify-between text-[10.5px] py-1 border-b border-dotted border-[#c3d2c8]">
                <span className="text-[#5c7266]">COMMODITY</span><b>{selected.commodity}</b>
              </div>
              <div className="flex justify-between text-[10.5px] py-1 border-b border-dotted border-[#c3d2c8]">
                <span className="text-[#5c7266]">NET WEIGHT</span><b>{selected.weight} kg</b>
              </div>
              <div className="flex justify-between text-[10.5px] py-1 border-b border-dotted border-[#c3d2c8]">
                <span className="text-[#5c7266]">MOISTURE</span><b>{selected.moisture}%</b>
              </div>
              <div className="flex justify-between text-[10.5px] py-1 border-b border-dotted border-[#c3d2c8]">
                <span className="text-[#5c7266]">PCIC POLICY</span><b>{selected.policy}</b>
              </div>
              <div className="flex justify-between text-[10.5px] py-1 border-b border-dotted border-[#c3d2c8]">
                <span className="text-[#5c7266]">PAPER QUEDAN (ACT 2137)</span><b>{meta.paperQuedanNo}</b>
              </div>
              <div className="flex justify-between text-[10.5px] py-1">
                <span className="text-[#5c7266]">PRIOR WHSE LIEN</span><b>PHP {meta.warehouseLienPhp}</b>
              </div>
              <div className="mt-2.5 text-[9px] tracking-widest text-[#5c7266] text-center flex items-center justify-center gap-2">
                <span>SCAN TO VERIFY LIVE LIEN</span>
                <a href={`/verify?${verifyQuery}`} className="text-[#0b1a13] underline font-semibold">
                  OPEN VERIFIER →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

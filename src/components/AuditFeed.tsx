"use client";

import { useEffect, useState, useCallback } from "react";
import { usePublicClient } from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

interface ReceiptRow {
  id: string;
  commodity: string;
  weightKg: string;
  moisture: string;
  coopId: string;
  pcicPolicy: string;
  status: string;
  badgeColor: string;
}

const COMMODITIES = ["Yellow Corn", "White Corn", "Palay Rice"];
const STATUS_META: Record<number, { label: string; color: string }> = {
  0: { label: "MINTED", color: "bg-[#dcfce7] text-[#14532d] border border-[#86efac]" },
  1: { label: "PLEDGED AS COLLATERAL", color: "bg-[#fef3c7] text-[#92400e] border border-[#fcd34d]" },
  2: { label: "SETTLED", color: "bg-sky-50 text-sky-800 border border-sky-200" },
  3: { label: "REDEEMED", color: "bg-purple-50 text-purple-800 border border-purple-200" },
  4: { label: "IMPAIRED", color: "bg-rose-50 text-rose-800 border border-rose-200" },
};

export function AuditFeed({ onSelectReceipt }: { onSelectReceipt: (id: string) => void }) {
  const publicClient = usePublicClient({ chainId: ANI_RECEIPT_CONFIG.chainId });
  const [rows, setRows] = useState<ReceiptRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAllReceipts = useCallback(async () => {
    if (!publicClient) return;
    try {
      const list: ReceiptRow[] = [];
      for (let i = 1n; i <= 50n; i++) {
        const data = (await publicClient.readContract({
          address: ANI_RECEIPT_CONFIG.address,
          abi: ANI_RECEIPT_CONFIG.abi,
          functionName: "receipts",
          args: [i],
        })) as readonly [
          bigint,
          number,
          bigint,
          bigint,
          string,
          string,
          string,
          `0x${string}`,
          `0x${string}`,
          `0x${string}`,
          number,
          bigint,
        ];

        if (!data || data[0] === 0n) break;

        const statusCode = Number(data[10]);
        const meta = STATUS_META[statusCode] ?? {
          label: "UNKNOWN",
          color: "bg-slate-100 text-slate-700 border border-slate-300",
        };

        list.push({
          id: data[0].toString(),
          commodity: COMMODITIES[Number(data[1])] ?? "Unknown",
          weightKg: data[2].toString(),
          moisture: data[3].toString(),
          coopId: data[5],
          pcicPolicy: data[6],
          status: meta.label,
          badgeColor: meta.color,
        });
      }
      setRows(list.reverse());
    } catch (err) {
      console.error("Error reading receipts:", err);
    } finally {
      setLoading(false);
    }
  }, [publicClient]);

  useEffect(() => {
    fetchAllReceipts();
    const timer = setInterval(fetchAllReceipts, 10000);
    return () => clearInterval(timer);
  }, [fetchAllReceipts]);

  return (
    <section className="rounded-[18px] bg-white border border-[#bdd3c6] p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#09452C]">
            Live On-Chain Receipt Registry
          </h2>
          <p className="text-xs text-[#4b6658] mt-0.5">
            Auto-refreshes every 10s · Click any row to load into Inspector &amp; QR Tag Printer
          </p>
        </div>
        <button
          onClick={fetchAllReceipts}
          className="px-3.5 py-1.5 bg-[#f6faf7] hover:bg-[#e5efe9] border border-[#bdd3c6] text-[#09452C] font-semibold rounded-[9px] text-xs transition-colors cursor-pointer"
        >
          Sync Now
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-[#4b6658]">Reading on-chain receipts from Base Sepolia...</p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-[#4b6658]">No minted receipts found yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-[12px] border border-[#d9e6de]">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#f6faf7] border-b border-[#d9e6de] text-[#4b6658] font-mono-code uppercase">
              <tr>
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Commodity</th>
                <th className="py-3 px-4">Weight / Moisture</th>
                <th className="py-3 px-4">Cooperative</th>
                <th className="py-3 px-4">PCIC Policy</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5efe9]">
              {rows.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => onSelectReceipt(r.id)}
                  className="hover:bg-[#f6faf7] transition-colors cursor-pointer"
                >
                  <td className="py-3 px-4 font-mono-code text-[#0DA86B] font-bold">
                    #{r.id}
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#09452C]">{r.commodity}</td>
                  <td className="py-3 px-4 text-[#365343]">
                    {r.weightKg} kg ({r.moisture}%)
                  </td>
                  <td className="py-3 px-4 text-[#365343]">{r.coopId}</td>
                  <td className="py-3 px-4 font-mono-code text-[#4b6658]">{r.pcicPolicy}</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className={`px-2.5 py-0.5 rounded-full font-mono-code text-[11px] font-bold ${r.badgeColor}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

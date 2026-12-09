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
  0: { label: "MINTED", color: "bg-emerald-950 text-emerald-400 border border-emerald-800" },
  1: { label: "PLEDGED AS COLLATERAL", color: "bg-sky-950 text-sky-400 border border-sky-800" },
  2: { label: "SETTLED", color: "bg-indigo-950 text-indigo-400 border border-indigo-800" },
  3: { label: "REDEEMED", color: "bg-purple-950 text-purple-400 border border-purple-800" },
  4: { label: "IMPAIRED", color: "bg-rose-950 text-rose-400 border border-rose-800" },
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

        // Stop scanning once we hit the first unminted ID (id === 0n)
        if (!data || data[0] === 0n) break;

        const statusCode = Number(data[10]);
        const meta = STATUS_META[statusCode] ?? {
          label: "UNKNOWN",
          color: "bg-slate-800 text-slate-300",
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
    <section className="p-5 rounded-lg bg-slate-900 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Live On-Chain Receipt Registry</h2>
          <p className="text-xs text-slate-400">Auto-refreshes every 10s • Click any row to inspect</p>
        </div>
        <button
          onClick={fetchAllReceipts}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs"
        >
          Sync Now
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">Reading on-chain receipts from Base Sepolia...</p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-slate-400">No minted receipts found yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 pr-3">ID</th>
                <th className="py-2 pr-3">Commodity</th>
                <th className="py-2 pr-3">Weight / Moisture</th>
                <th className="py-2 pr-3">Cooperative</th>
                <th className="py-2 pr-3">PCIC Policy</th>
                <th className="py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {rows.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => onSelectReceipt(r.id)}
                  className="hover:bg-slate-950/70 cursor-pointer"
                >
                  <td className="py-2.5 pr-3 font-mono text-emerald-400 font-semibold">
                    #{r.id}
                  </td>
                  <td className="py-2.5 pr-3 font-medium text-slate-100">{r.commodity}</td>
                  <td className="py-2.5 pr-3 text-slate-300">
                    {r.weightKg} kg ({r.moisture}%)
                  </td>
                  <td className="py-2.5 pr-3 text-slate-300">{r.coopId}</td>
                  <td className="py-2.5 pr-3 font-mono text-slate-400">{r.pcicPolicy}</td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded font-medium ${r.badgeColor}`}>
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

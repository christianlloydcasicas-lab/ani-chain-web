"use client";

import { useReadContract } from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";
import { SackTagPrinter } from "./SackTagPrinter";
import { getQuedanMeta } from "../lib/quedanMeta";

const COMMODITIES = ["Yellow Corn", "White Corn", "Palay Rice"];
const STATUSES = ["MINTED", "PLEDGED AS COLLATERAL", "SETTLED", "REDEEMED", "IMPAIRED"];

export function ReceiptInspector({
  lookupId,
  onChangeId,
}: {
  lookupId: string;
  onChangeId: (id: string) => void;
}) {
  const parsedId = BigInt(lookupId || "0");

  const { data: receipt, refetch, error, isLoading } = useReadContract({
    address: ANI_RECEIPT_CONFIG.address,
    abi: ANI_RECEIPT_CONFIG.abi,
    chainId: ANI_RECEIPT_CONFIG.chainId,
    functionName: "receipts",
    args: [parsedId],
    query: {
      enabled: parsedId > BigInt(0),
      refetchInterval: 5000,
    },
  });

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Inspect Warehouse Receipt</h2>
          <p className="text-xs text-slate-400">Live auto-refresh every 5s</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-400">Token / Receipt ID:</label>
          <input
            type="number"
            min="1"
            value={lookupId}
            onChange={(e) => onChangeId(e.target.value)}
            className="w-20 px-2 py-1 bg-slate-950 border border-slate-700 rounded text-sm"
          />
          <button
            onClick={() => refetch()}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs"
          >
            Refresh
          </button>
        </div>
      </div>

      {isLoading && <p className="text-sm text-slate-400">Loading receipt from Base Sepolia...</p>}

      {error && (
        <p className="text-xs text-rose-400 bg-rose-950/50 p-3 rounded border border-rose-800 font-mono">
          RPC Error: {error.message}
        </p>
      )}

      {receipt && receipt[0] > BigInt(0) ? (() => {
        const meta = getQuedanMeta(lookupId, String(receipt[6]));
        return (
        <div className="flex flex-col md:flex-row gap-4 bg-slate-950 p-4 rounded border border-slate-800 items-center justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm flex-1 w-full">
            <div>
              <span className="text-slate-400 block">Commodity</span>
              <span className="font-medium">{COMMODITIES[Number(receipt[1])]}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Net Weight</span>
              <span className="font-medium">{receipt[2].toString()} kg</span>
            </div>
            <div>
              <span className="text-slate-400 block">Moisture</span>
              <span className="font-medium">{receipt[3].toString()}%</span>
            </div>
            <div>
              <span className="text-slate-400 block">Cooperative</span>
              <span className="font-medium">{String(receipt[5])}</span>
            </div>
            <div>
              <span className="text-slate-400 block">PCIC Policy</span>
              <span className="font-medium">{String(receipt[6])}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Status</span>
              <span className="font-semibold text-emerald-400">{STATUSES[Number(receipt[10])]}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Paper Quedan (Act 2137)</span>
              <span className="font-mono font-medium text-amber-300">{meta.paperQuedanNo}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Prior Whse Lien</span>
              <span className="font-mono font-medium text-amber-300">₱{meta.warehouseLienPhp}</span>
            </div>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-4">
            <SackTagPrinter
              receiptId={lookupId}
              commodity={COMMODITIES[Number(receipt[1])]}
              netWeightKg={receipt[2].toString()}
              moisturePercent={receipt[3].toString()}
              coopId={String(receipt[5])}
              pcicPolicy={String(receipt[6])}
              paperQuedanNo={meta.paperQuedanNo}
              warehouseLienPhp={meta.warehouseLienPhp}
              contractAddress={ANI_RECEIPT_CONFIG.address}
            />
          </div>
        </div>
        );
      })() : (
        !isLoading && !error && (
          <p className="text-sm text-slate-400">No receipt found for Token / Receipt ID #{lookupId}.</p>
        )
      )}
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useWriteContract } from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

export function PostDryingPanel({ selectedReceiptId }: { selectedReceiptId?: string }) {
  const [receiptId, setReceiptId] = useState(selectedReceiptId || "3");
  useEffect(() => {
    if (selectedReceiptId) setReceiptId(selectedReceiptId);
  }, [selectedReceiptId]);
  const [driedWeight, setDriedWeight] = useState("4750");
  const [finalMoisture, setFinalMoisture] = useState("13");
  const { writeContract, isPending } = useWriteContract();

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-emerald-800/60 space-y-4">
      <h2 className="text-lg font-semibold text-emerald-400">
        Warehouse Operator: Update Post-Drying Metrics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
        <input
          type="number"
          min="1"
          value={receiptId}
          onChange={(e) => setReceiptId(e.target.value)}
          placeholder="Receipt ID"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="number"
          value={driedWeight}
          onChange={(e) => setDriedWeight(e.target.value)}
          placeholder="Dried Weight (kg)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="number"
          value={finalMoisture}
          onChange={(e) => setFinalMoisture(e.target.value)}
          placeholder="Final Moisture (%)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
      </div>
      <button
        disabled={isPending}
        onClick={() =>
          writeContract({
            ...ANI_RECEIPT_CONFIG,
            functionName: "updatePostDryingMetrics",
            args: [BigInt(receiptId), BigInt(driedWeight), BigInt(finalMoisture)],
          })
        }
        className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white rounded text-sm font-medium"
      >
        {isPending ? "Updating..." : "Save Post-Drying Metrics"}
      </button>
    </section>
  );
}

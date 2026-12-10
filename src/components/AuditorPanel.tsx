"use client";

import { useEffect, useState } from "react";
import { useWriteContract } from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

export function AuditorPanel({ selectedReceiptId }: { selectedReceiptId?: string }) {
  const [receiptId, setReceiptId] = useState(selectedReceiptId || "3");
  useEffect(() => {
    if (selectedReceiptId) setReceiptId(selectedReceiptId);
  }, [selectedReceiptId]);
  const [reason, setReason] = useState("Typhoon flood water intrusion - PCIC claim filed");
  const { writeContract, isPending } = useWriteContract();

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-rose-800/60 space-y-4">
      <h2 className="text-lg font-semibold text-rose-400">
        Auditor: Flag Calamity Impairment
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
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Impairment Reason"
          className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
      </div>
      <button
        disabled={isPending}
        onClick={() =>
          writeContract({
            ...ANI_RECEIPT_CONFIG,
            functionName: "flagCalamityImpairment",
            args: [BigInt(receiptId), reason],
          })
        }
        className="px-4 py-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded text-sm font-medium"
      >
        {isPending ? "Flagging..." : "Flag Receipt as Impaired"}
      </button>
    </section>
  );
}

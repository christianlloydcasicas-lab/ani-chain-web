"use client";

import { useState } from "react";
import { useWriteContract } from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

export function AdminPanel() {
  const [coopId, setCoopId] = useState("CDA-ISABELA-001");
  const { writeContract, isPending } = useWriteContract();

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-amber-800/60 space-y-4">
      <h2 className="text-lg font-semibold text-amber-400">Admin: Verify CDA Cooperative</h2>
      <div className="flex gap-3">
        <input
          type="text"
          value={coopId}
          onChange={(e) => setCoopId(e.target.value)}
          placeholder="CDA-ISABELA-001"
          className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded text-sm"
        />
        <button
          disabled={isPending}
          onClick={() =>
            writeContract({
              ...ANI_RECEIPT_CONFIG,
              functionName: "setCoopVerification",
              args: [coopId, true],
            })
          }
          className="px-4 py-2 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white rounded text-sm font-medium"
        >
          {isPending ? "Confirming..." : "Approve Cooperative"}
        </button>
      </div>
    </section>
  );
}

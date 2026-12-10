"use client";

import { useEffect, useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

export function LifecycleActionsPanel({ selectedReceiptId }: { selectedReceiptId?: string }) {
  const { address } = useAccount();
  const { writeContract, isPending } = useWriteContract();

  const [receiptId, setReceiptId] = useState(selectedReceiptId || "3");
  useEffect(() => {
    if (selectedReceiptId) setReceiptId(selectedReceiptId);
  }, [selectedReceiptId]);
  const [targetAddr, setTargetAddr] = useState("");
  const [payoutAmount, setPayoutAmount] = useState("150000");

  const idBigInt = BigInt(receiptId || "0");
  const resolvedAddr = (targetAddr || address) as `0x${string}`;

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-sky-800/60 space-y-4">
      <h2 className="text-lg font-semibold text-sky-400">
        Farmer &amp; Lender: Collateral, Settlement &amp; Redemption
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
          value={targetAddr}
          onChange={(e) => setTargetAddr(e.target.value)}
          placeholder="Lender Escrow / Recipient (0x...)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded font-mono"
        />
        <input
          type="number"
          value={payoutAmount}
          onChange={(e) => setPayoutAmount(e.target.value)}
          placeholder="Loan Payout Amount (PHP)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        <button
          disabled={isPending || idBigInt === BigInt(0)}
          onClick={() =>
            writeContract({
              ...ANI_RECEIPT_CONFIG,
              functionName: "pledgeCollateral",
              args: [idBigInt, resolvedAddr],
            })
          }
          className="px-4 py-2 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white rounded font-medium"
        >
          1. Pledge Collateral
        </button>

        <button
          disabled={isPending || idBigInt === BigInt(0)}
          onClick={() =>
            writeContract({
              ...ANI_RECEIPT_CONFIG,
              functionName: "settleLoan",
              args: [idBigInt, resolvedAddr, BigInt(payoutAmount || "0")],
            })
          }
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded font-medium"
        >
          2. Settle Loan
        </button>

        <button
          disabled={isPending || idBigInt === BigInt(0)}
          onClick={() =>
            writeContract({
              ...ANI_RECEIPT_CONFIG,
              functionName: "redeemReceipt",
              args: [idBigInt],
            })
          }
          className="px-4 py-2 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white rounded font-medium"
        >
          3. Redeem &amp; Burn Receipt
        </button>
      </div>
    </section>
  );
}

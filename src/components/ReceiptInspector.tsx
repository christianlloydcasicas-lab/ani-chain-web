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
    <section className="rounded-[18px] bg-white border border-[#bdd3c6] p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#09452C]">
            Inspect Warehouse Receipt
          </h2>
          <p className="text-xs text-[#4b6658] mt-0.5">
            Live Base Sepolia auto-refresh every 5s
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-[#365343]">
            Token / Receipt ID:
          </label>
          <input
            type="number"
            min="1"
            value={lookupId}
            onChange={(e) => onChangeId(e.target.value)}
            className="w-20 px-3 py-1.5 bg-[#f6faf7] border border-[#bdd3c6] rounded-[9px] text-sm font-mono-code font-semibold text-[#09452C] focus:outline-none focus:border-[#0DA86B]"
          />
          <button
            onClick={() => refetch()}
            className="px-3.5 py-1.5 bg-[#f6faf7] hover:bg-[#e5efe9] border border-[#bdd3c6] text-[#09452C] font-semibold rounded-[9px] text-xs transition-colors cursor-pointer"
          >
            Refresh
          </button>
        </div>
      </div>

      {isLoading && (
        <p className="text-sm text-[#4b6658]">Loading receipt from Base Sepolia...</p>
      )}

      {error && (
        <p className="text-xs text-rose-700 bg-rose-50 p-3.5 rounded-[12px] border border-rose-200 font-mono-code">
          RPC Error: {error.message}
        </p>
      )}

      {receipt && receipt.receiptId > BigInt(0) ? (() => {
        const meta = getQuedanMeta(lookupId, String(receipt.pcicPolicyId));
        return (
          <div className="flex flex-col md:flex-row gap-5 bg-[#f6faf7] p-5 rounded-[14px] border border-[#d9e6de] items-center justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm flex-1 w-full">
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Commodity</span>
                <span className="font-semibold text-[#09452C]">{COMMODITIES[Number(receipt.commodity)]}</span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Net Weight</span>
                <span className="font-semibold text-[#09452C]">{receipt.netWeightKg.toString()} kg</span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Moisture</span>
                <span className="font-semibold text-[#09452C]">{receipt.moisturePercentage.toString()}%</span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Cooperative</span>
                <span className="font-semibold text-[#09452C]">{String(receipt.coopId)}</span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">PCIC Policy</span>
                <span className="font-mono-code text-xs font-semibold text-[#09452C]">{String(receipt.pcicPolicyId)}</span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Status</span>
                <span className={`inline-block font-mono-code text-xs font-bold px-2.5 py-0.5 rounded-full ${receipt.isImpaired ? "bg-rose-50 text-rose-800 border border-rose-200" : "bg-[#dcfce7] text-[#14532d] border border-[#86efac]"}`}>
                  {receipt.isImpaired ? "IMPAIRED" : STATUSES[Number(receipt.status)]}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Paper Quedan (Act 2137)</span>
                <span className="font-mono-code font-semibold text-[#b45309]">{(receipt.paperQuedanNo || meta.paperQuedanNo)}</span>
              </div>
              <div>
                <span className="text-xs text-[#4b6658] block mb-0.5">Prior Whse Lien</span>
                <span className="font-mono-code font-semibold text-[#b45309]">₱{(receipt.paperQuedanNo ? Number(receipt.priorWarehouseLienPhp).toLocaleString("en-PH") : meta.warehouseLienPhp)}</span>
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[#d9e6de] pt-4 md:pt-0 md:pl-5">
              <SackTagPrinter
                receiptId={lookupId}
                commodity={COMMODITIES[Number(receipt.commodity)]}
                netWeightKg={receipt.netWeightKg.toString()}
                moisturePercent={receipt.moisturePercentage.toString()}
                coopId={String(receipt.coopId)}
                pcicPolicy={String(receipt.pcicPolicyId)}
                paperQuedanNo={meta.paperQuedanNo}
                warehouseLienPhp={meta.warehouseLienPhp}
                contractAddress={ANI_RECEIPT_CONFIG.address}
              />
            </div>
          </div>
        );
      })() : (
        !isLoading && !error && (
          <p className="text-sm text-[#4b6658]">
            No receipt found for Token / Receipt ID #{lookupId}.
          </p>
        )
      )}
    </section>
  );
}

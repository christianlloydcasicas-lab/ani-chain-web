"use client";

import { useReadContract } from "wagmi";
import { QRCodeSVG } from "qrcode.react";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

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

  const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const explorerUrl = `${origin}/verify?id=${lookupId}`;

  const escapeHtml = (val: string) =>
    val.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const handlePrintTag = () => {
    if (!receipt) return;
    const printWin = window.open("", "_blank", "width=420,height=520");
    if (!printWin) return;
    const svgEl = document.getElementById("ani-receipt-qr")?.outerHTML ?? "";
    printWin.document.write(`
      <html>
        <head><title>Ani Chain Sack Tag #${lookupId}</title></head>
        <body style="font-family: sans-serif; text-align: center; padding: 24px;">
          <h2 style="margin-bottom: 4px;">ANI CHAIN WAREHOUSE RECEIPT</h2>
          <p style="margin-top: 0; color: #555;">Receipt #${escapeHtml(lookupId)} • ${escapeHtml(String(receipt[5]))}</p>
          <div style="margin: 16px auto;">${svgEl}</div>
          <p><strong>${COMMODITIES[Number(receipt[1])]}</strong> — ${receipt[2].toString()} kg (${receipt[3].toString()}% moisture)</p>
          <p style="font-size: 12px; color: #444;">PCIC Policy: ${escapeHtml(String(receipt[6]))}</p>
          <p style="font-size: 10px; color: #777; word-break: break-all;">Contract: ${ANI_RECEIPT_CONFIG.address}</p>
          <script>window.onload = () => { window.print(); window.close(); };</script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Inspect Warehouse Receipt</h2>
          <p className="text-xs text-slate-400">Live auto-refresh every 5s</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-400">Receipt ID:</label>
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

      {receipt && receipt[0] > BigInt(0) ? (
        <div className="flex flex-col md:flex-row gap-4 bg-slate-950 p-4 rounded border border-slate-800 items-center justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm flex-1 w-full">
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
              <span className="font-medium">{receipt[5]}</span>
            </div>
            <div>
              <span className="text-slate-400 block">PCIC Policy</span>
              <span className="font-medium">{receipt[6]}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Status</span>
              <span className="font-semibold text-emerald-400">{STATUSES[Number(receipt[10])]}</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-4">
            <div className="bg-white p-2 rounded">
              <QRCodeSVG id="ani-receipt-qr" value={explorerUrl} size={96} />
            </div>
            <button
              onClick={handlePrintTag}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-medium"
            >
              Print Sack Tag
            </button>
          </div>
        </div>
      ) : (
        !isLoading && !error && (
          <p className="text-sm text-slate-400">No receipt found for ID #{lookupId}.</p>
        )
      )}
    </section>
  );
}

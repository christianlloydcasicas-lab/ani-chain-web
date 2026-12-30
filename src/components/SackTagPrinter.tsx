"use client";

import React, { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { getQuedanMeta } from "../lib/quedanMeta";

export interface SackTagProps {
  receiptId: number | string;
  commodity: string;
  netWeightKg: number | string;
  moisturePercent: number | string;
  coopId: string;
  pcicPolicy: string;
  paperQuedanNo?: string;
  warehouseLienPhp?: string;
  contractAddress?: string;
}

export function SackTagPrinter({
  receiptId,
  commodity,
  netWeightKg,
  moisturePercent,
  coopId,
  pcicPolicy,
  paperQuedanNo,
  warehouseLienPhp,
  contractAddress = "0x553c7B49C7F87187D411701E637f3CE7B4997909",
}: SackTagProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);

  const meta = getQuedanMeta(receiptId, pcicPolicy);
  const resolvedQuedan = paperQuedanNo || meta.paperQuedanNo;
  const resolvedLien = warehouseLienPhp || meta.warehouseLienPhp;

  const formattedId = String(receiptId).padStart(4, "0");
  const query = `id=${receiptId}&quedan=${encodeURIComponent(resolvedQuedan)}&lien=${encodeURIComponent(resolvedLien)}`;
  const verifyUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/verify?${query}`
      : `https://vercel.app{query}`;

  const handlePrintTag = () => {
    const printContent = printAreaRef.current?.innerHTML;
    if (!printContent) return;

    const printWindow = window.open("", "_blank", "width=480,height=680");
    if (!printWindow) {
      alert("Please allow pop-ups to print the warehouse sack tag.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Ani Chain Sack Tag - Token #${formattedId}</title>
          <style>
            @page { size: 4in 6in; margin: 0.25in; }
            body {
              font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
              color: #000000; background: #ffffff; margin: 0; padding: 0;
              display: flex; justify-content: center;
            }
            .tag-container {
              width: 100%; max-width: 340px; border: 3px solid #000000;
              border-radius: 8px; padding: 10px; box-sizing: border-box; text-align: center;
            }
            .header {
              font-size: 13px; font-weight: 800; letter-spacing: 0.08em;
              text-transform: uppercase; border-bottom: 2px solid #000000;
              padding-bottom: 6px; margin-bottom: 10px;
            }
            .qr-box {
              display: inline-block; padding: 8px; border: 2px solid #000000;
              border-radius: 6px; background: #ffffff;
            }
            .token-badge {
              margin-top: 8px; padding: 5px 8px; background: #000000; color: #ffffff;
              font-size: 16px; font-weight: 900; letter-spacing: 0.05em; border-radius: 4px;
            }
            .sub-label { font-size: 10px; margin-top: 4px; color: #333333; }
            .meta-table {
              width: 100%; border-collapse: collapse; margin-top: 8px;
              text-align: left; font-size: 11px;
            }
            .meta-table td { padding: 3.5px 4px; border-top: 1px solid #cccccc; }
            .meta-table td.label { font-weight: 700; color: #444444; width: 45%; }
            .meta-table td.val { font-weight: 800; text-align: right; }
            .footer {
              margin-top: 8px; padding-top: 6px; border-top: 2px dashed #000000;
              font-size: 9px; line-height: 1.35; word-break: break-all;
            }
          </style>
        </head>
        <body>
          ${printContent}
          <script>
            window.onload = function() { window.focus(); window.print(); window.close(); };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center rounded-lg border border-slate-700 bg-white p-3 text-center shadow-sm">
        <QRCodeSVG value={verifyUrl} size={112} level="H" includeMargin={false} className="mx-auto block" />
        <div className="mt-2 w-full rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-emerald-400">
          TOKEN #{receiptId}
        </div>
        <div className="mt-1 font-mono text-[10px] font-semibold text-slate-800">
          {resolvedQuedan} · Lien ₱{resolvedLien}
        </div>
      </div>

      <button
        type="button"
        onClick={handlePrintTag}
        className="mt-2 w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500 hover:bg-slate-700 hover:text-white cursor-pointer"
      >
        Print Sack Tag
      </button>

      <div ref={printAreaRef} className="hidden">
        <div className="tag-container">
          <div className="header">ANI CHAIN • WAREHOUSE LOT TAG</div>

          <div className="qr-box">
            <QRCodeSVG value={verifyUrl} size={132} level="H" />
          </div>

          <div className="token-badge">TOKEN / RECEIPT #{formattedId}</div>
          <div className="sub-label">Act No. 2137 Digital Twin (Base Sepolia)</div>

          <table className="meta-table">
            <tbody>
              <tr>
                <td className="label">PAPER QUEDAN NO.</td>
                <td className="val">{resolvedQuedan}</td>
              </tr>
              <tr>
                <td className="label">PRIOR WHSE LIEN</td>
                <td className="val">PHP {resolvedLien}</td>
              </tr>
              <tr>
                <td className="label">COOPERATIVE</td>
                <td className="val">{coopId}</td>
              </tr>
              <tr>
                <td className="label">COMMODITY</td>
                <td className="val">{commodity}</td>
              </tr>
              <tr>
                <td className="label">NET WEIGHT</td>
                <td className="val">{netWeightKg} kg</td>
              </tr>
              <tr>
                <td className="label">MOISTURE</td>
                <td className="val">{moisturePercent}%</td>
              </tr>
              <tr>
                <td className="label">PCIC POLICY</td>
                <td className="val">{pcicPolicy}</td>
              </tr>
            </tbody>
          </table>

          <div className="footer">
            <strong>SCAN TO VERIFY LIVE LIEN &amp; QUEDAN LINK:</strong>
            <br />
            {verifyUrl}
            <br />
            Contract: {contractAddress}
          </div>
        </div>
      </div>
    </div>
  );
}

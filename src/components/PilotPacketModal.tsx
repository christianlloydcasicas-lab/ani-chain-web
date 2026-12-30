"use client";

import React, { useState } from "react";
import { PILOT_DOCS, DocTab } from "../lib/pilotPacketDocs";

export function PilotPacketModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<DocTab>("brief");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const currentDoc = PILOT_DOCS[activeTab];

  const handlePrintAll = () => {
    const win = window.open("", "_blank", "width=850,height=950");
    if (!win) {
      alert("Please allow pop-ups to print or save the Pilot Packet as PDF.");
      return;
    }
    const sectionsHtml = (["brief", "loi", "consent"] as DocTab[])
      .map(
        (k, i) => `
        <div class="doc-page ${i > 0 ? "page-break" : ""}">
          <div class="doc-kicker">ANI CHAIN PILOT PACKET · DOCUMENT ${i + 1} OF 3</div>
          <h1>${PILOT_DOCS[k].title}</h1>
          <div class="doc-sub">${PILOT_DOCS[k].subtitle}</div>
          <pre>${PILOT_DOCS[k].body}</pre>
        </div>`
      )
      .join("");

    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Ani Chain — Rural Bank & Cooperative Pilot Packet</title>
          <style>
            @page { size: letter; margin: 0.65in; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; line-height: 1.5; margin: 0; }
            .page-break { page-break-before: always; }
            .doc-kicker { font-family: monospace; font-size: 10px; letter-spacing: 0.12em; color: #047857; font-weight: 700; }
            h1 { font-size: 17px; margin: 4px 0 2px; color: #064e3b; }
            .doc-sub { font-size: 12px; color: #4b5563; border-bottom: 2px solid #064e3b; padding-bottom: 8px; margin-bottom: 14px; }
            pre { white-space: pre-wrap; font-family: inherit; font-size: 12px; margin: 0; }
          </style>
        </head>
        <body>
          ${sectionsHtml}
          <script>window.onload = function() { window.focus(); window.print(); };</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  const handleDownloadTxt = () => {
    const fullText = (["brief", "loi", "consent"] as DocTab[])
      .map(
        (k, i) =>
          `====================================================================\nDOCUMENT ${i + 1} OF 3: ${PILOT_DOCS[k].title}\n${PILOT_DOCS[k].subtitle}\n====================================================================\n\n${PILOT_DOCS[k].body}`
      )
      .join("\n\n\n");
    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ani-Chain-Pilot-Packet-2026.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(`${currentDoc.title}\n${currentDoc.subtitle}\n\n${currentDoc.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#0c1c16] border border-[#2a4d3d] text-[#eef6f1] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[#1e3a2e] bg-[#091510]">
          <div>
            <span className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#34d399]">
              Rural Bank &amp; Cooperative Onboarding
            </span>
            <h3 className="font-display text-lg font-bold">Ani Chain Pilot Packet (3 Documents)</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg border border-[#2a4d3d] text-[#8fa89b] hover:text-white hover:border-[#34d399] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-wrap gap-2 px-6 py-3 border-b border-[#1e3a2e] bg-[#0b1913]">
          {(["brief", "loi", "consent"] as DocTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`font-mono-code text-xs px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                activeTab === tab
                  ? "bg-[#34d399]/15 border-[#34d399] text-[#34d399] font-semibold"
                  : "border-[#2a4d3d] text-[#8fa89b] hover:text-[#eef6f1]"
              }`}
            >
              {PILOT_DOCS[tab].tabLabel}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto space-y-3 flex-1 bg-[#07120e]">
          <div className="border-b border-[#1e3a2e] pb-3">
            <h4 className="font-display text-base font-bold text-[#34d399]">{currentDoc.title}</h4>
            <p className="text-xs text-[#8fa89b] mt-0.5">{currentDoc.subtitle}</p>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-[#d4e6dc]">
            {currentDoc.body}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-[#1e3a2e] bg-[#091510]">
          <span className="text-[11px] text-[#8fa89b]">
            Draft templates for pilot evaluation · Not formal legal advice
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-lg border border-[#2a4d3d] text-xs font-medium text-[#d4e6dc] hover:border-[#34d399] hover:text-white cursor-pointer"
            >
              {copied ? "Copied!" : "Copy Text"}
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="px-3.5 py-2 rounded-lg border border-[#2a4d3d] text-xs font-medium text-[#d4e6dc] hover:border-[#34d399] hover:text-white cursor-pointer"
            >
              Download .TXT
            </button>
            <button
              type="button"
              onClick={handlePrintAll}
              className="px-4 py-2 rounded-lg bg-[#34d399] hover:bg-[#4ee0a8] text-[#04140d] text-xs font-bold cursor-pointer"
            >
              Print / Save All as PDF ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

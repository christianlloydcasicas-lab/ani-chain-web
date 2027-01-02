"use client";

import React, { useState } from "react";

interface Pillar {
  badge: string;
  title: string;
  description: string;
}

interface RoadmapPhase {
  phase: string;
  title: string;
  status: string;
  statusStyle: string;
  description: string;
  impact: string;
}

const PILLARS: Pillar[] = [
  {
    badge: "ERC-1155 ESCROW LOCK",
    title: "Zero Double-Pledging",
    description:
      "Once a Digital Quedan is pledged to a lender, on-chain transfer locks prevent the underlying grain from being re-pledged or redeemed until the loan is settled.",
  },
  {
    badge: "WALLETLESS QR AUDIT",
    title: "Instant Field & Bank Verification",
    description:
      "Every sack tag carries a QR code linked directly to live on-chain weight, moisture, CDA cooperative ID, and PCIC insurance records—verifiable on any smartphone without a crypto wallet.",
  },
  {
    badge: "HALMOS & SLITHER VERIFIED",
    title: "Bank-Grade Security",
    description:
      "Our AniReceipt smart contracts are hardened with formal mathematical verification (Halmos) and static analysis (Slither) to enforce strict separation between warehouse operators, lenders, and claims auditors.",
  },
];

const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "PHASE 01",
    title: "Digital Quedan Core & QR Verification",
    status: "LIVE ON BASE SEPOLIA",
    statusStyle: "bg-[#059669]/15 text-[#065f46] border-[#059669]/30",
    description:
      "Tokenized ERC-1155 warehouse receipts with CDA cooperative verification, post-drying shrinkage updates, on-chain collateral lien locking, PCIC calamity impairment flagging, and walletless smartphone QR sack verification.",
    impact:
      "Proves end-to-end receipt integrity and eliminates double-pledging risk during shadow pilots with Isabela cooperatives and lenders.",
  },
  {
    phase: "PHASE 02",
    title: "Gasless Operator UX & Partial Loan Releases",
    status: "Q2 2026",
    statusStyle: "bg-amber-500/15 text-amber-900 border-amber-500/30",
    description:
      "Sponsored meta-transactions (account abstraction) so warehouse staff and rural bank officers sign actions via standard web logins, alongside tranche-based escrow releases as stored grain is sold in batches.",
    impact:
      "Removes all cryptocurrency friction for non-technical staff and lets cooperatives repay loans flexibly without unlocking entire warehouse lots at once.",
  },
  {
    phase: "PHASE 03",
    title: "PCIC Claim Automation & Farmer Credit Passports",
    status: "Q3–Q4 2026",
    statusStyle: "bg-[#1e3a2e]/10 text-[#1e3a2e] border-[#1e3a2e]/25",
    description:
      "Direct oracle verification for PCIC typhoon/flood indemnity claims and privacy-preserving harvest track records built from verified deliveries and on-time loan repayments.",
    impact:
      "Accelerates insurance payouts after severe weather and helps reliable smallholder farmers qualify for lower-interest pre-harvest input loans.",
  },
  {
    phase: "PHASE 04",
    title: "Institutional Offtaker Portal & Peso Settlement Rails",
    status: "2027",
    statusStyle: "bg-[#1e3a2e]/10 text-[#1e3a2e] border-[#1e3a2e]/25",
    description:
      "Direct grain bidding for accredited millers and food processors, paired with automated payment splitting across BSP-compliant banking rails and regulated PHP stablecoins.",
    impact:
      "Connects cooperatives directly to institutional buyers while automatically settling bank liens and routing net harvest profits straight to farmers.",
  },
];

export default function MissionAndRoadmap() {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"mission" | "roadmap">("mission");

  return (
    <div className="rounded-2xl border border-[#1e3a2e]/15 bg-white/90 shadow-sm backdrop-blur-xs">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1e3a2e]/12 px-6 py-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#059669]" />
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
              Protocol Overview · Act No. 2137 &amp; RA 11057
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0b1f16]">
            Our Mission &amp; Product Roadmap
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {isOpen && (
            <div className="inline-flex rounded-lg border border-[#1e3a2e]/15 bg-[#f2f7f4] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("mission")}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === "mission"
                    ? "bg-[#0b1f16] text-[#eef6f1] shadow-xs"
                    : "text-[#365343] hover:text-[#0b1f16]"
                }`}
              >
                Our Mission
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("roadmap")}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === "roadmap"
                    ? "bg-[#0b1f16] text-[#eef6f1] shadow-xs"
                    : "text-[#365343] hover:text-[#0b1f16]"
                }`}
              >
                Product Roadmap
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="font-mono-code rounded-lg border border-[#1e3a2e]/20 px-3 py-1.5 text-xs font-medium text-[#365343] transition hover:bg-[#f2f7f4]"
          >
            {isOpen ? "Collapse" : "Expand"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="p-6">
          {activeTab === "mission" ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#059669]/25 bg-[#f2f7f4] p-5">
                <p className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#059669]">
                  Verified harvests. Unlocked rural capital.
                </p>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#365343]">
                  AniChain builds digital collateral infrastructure for
                  Philippine agriculture—turning stored{" "}
                  <span className="font-semibold text-[#0b1f16]">
                    Palay, Yellow Corn, and White Corn
                  </span>{" "}
                  into verifiable{" "}
                  <span className="font-semibold text-[#0b1f16]">
                    Digital Quedans
                  </span>{" "}
                  on Base. By eliminating paper receipt fraud and manual
                  underwriting delays, we help rural banks lend with confidence
                  so smallholder farmers never have to sell at predatory
                  harvest-time prices.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex flex-col justify-between rounded-xl border border-[#1e3a2e]/12 bg-[#fafcfb] p-5"
                  >
                    <div>
                      <span className="font-mono-code inline-block rounded bg-[#059669]/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#065f46]">
                        {pillar.badge}
                      </span>
                      <h3 className="mt-3 font-display text-base font-bold text-[#0b1f16]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#365343]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {ROADMAP_PHASES.map((item) => (
                <div
                  key={item.phase}
                  className="flex flex-col justify-between rounded-xl border border-[#1e3a2e]/12 bg-[#fafcfb] p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#059669]">
                        {item.phase}
                      </span>
                      <span
                        className={`font-mono-code rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.statusStyle}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-[#0b1f16]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#365343]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#1e3a2e]/10 pt-3">
                    <p className="text-xs leading-relaxed text-[#365343]">
                      <span className="font-semibold text-[#0b1f16]">
                        Why it matters:{" "}
                      </span>
                      {item.impact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

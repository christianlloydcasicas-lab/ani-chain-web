"use client";

import React, { useState } from "react";
import Link from "next/link";
import LandingRegistry from "@/components/LandingRegistry";
import { AniLogoMark } from "@/components/AniLogoMark";
import { ScrollBackdrop } from "@/components/ScrollBackdrop";
import { ScrollReveal } from "@/components/ScrollReveal";

const ROLES = {
  admin: {
    title: "Admin",
    desc: "The cooperative verifier. Admins decide which cooperatives are legitimate enough to have their warehouse receipts recognized on-chain.",
    actions: [
      { t: "Verify a cooperative", d: "Grant a cooperative ID like CDA-ISABELA-001 the right to have its lots minted." },
      { t: "Manage roles", d: "Assign warehouse operators and auditors to the addresses that need them." },
      { t: "Revoke access", d: "Remove a role if a warehouse or auditor is no longer trusted." },
    ],
  },
  operator: {
    title: "Warehouse Operator",
    desc: "The warehouse that physically holds the grain. Operators are the only role allowed to create and update receipts.",
    actions: [
      { t: "Mint a warehouse receipt", d: "Record commodity, net weight, moisture, cooperative and PCIC policy, then mint the ERC-1155 token." },
      { t: "Update post-drying metrics", d: "After drying, record the final weight and moisture so the receipt reflects the lot's real condition." },
      { t: "Print the sack tag", d: "Generate a QR lot tag that links the physical sack to its on-chain receipt." },
    ],
  },
  farmer: {
    title: "Farmer & Lender",
    desc: "The two sides of the credit relationship. Farmers pledge stored grain as collateral; lenders settle the loan and release the lien.",
    actions: [
      { t: "Pledge collateral", d: "Lock the receipt as security for a loan, making the lien visible to everyone." },
      { t: "Settle the loan", d: "Repay the loan and record the settlement against the receipt." },
      { t: "Redeem & burn", d: "Once settled, burn the receipt and release the grain back to the farmer." },
    ],
  },
  auditor: {
    title: "Auditor",
    desc: "The independent check. Auditors can flag a receipt when a calamity damages the stored commodity, preserving the evidence trail.",
    actions: [
      { t: "Flag calamity impairment", d: "Mark a receipt as impaired with a reason, such as typhoon flood intrusion and a filed PCIC claim." },
      { t: "Preserve the claim trail", d: "The impairment record stays on-chain for insurers and lenders to review." },
      { t: "Verify lot condition", d: "Cross-check the receipt's weight and moisture against the physical warehouse." },
    ],
  },
};

const STAGES = [
  { label: "Deposit", who: "Farmer", title: "Deliver the harvest", desc: "The farmer brings grain to a verified cooperative warehouse. Weight and moisture are measured and recorded off-chain." },
  { label: "Mint", who: "Warehouse Operator", title: "Mint the receipt", desc: "The operator records the lot's weight, moisture and PCIC policy, then mints an ERC-1155 token that represents the stored grain." },
  { label: "Pledge", who: "Farmer & Lender", title: "Pledge as collateral", desc: "The farmer locks the receipt as security for a loan. The lien is visible on-chain, so the same lot cannot be pledged twice." },
  { label: "Settle", who: "Lender", title: "Settle the loan", desc: "The loan is repaid and the settlement is recorded against the receipt, clearing the way for redemption." },
  { label: "Redeem", who: "Farmer", title: "Redeem and burn", desc: "The receipt is burned and the grain is released. The lot's full history remains auditable on-chain." },
];

const FAQS = [
  { q: "What exactly is an Ani Chain receipt?", a: "It's an ERC-1155 token that represents a specific lot of stored agricultural commodity — for example, 4,150 kg of white corn at 14% moisture in a cooperative warehouse. The token carries the cooperative ID, commodity, weight, moisture and PCIC policy number." },
  { q: "Why put warehouse receipts on a blockchain?", a: "Because a lender needs to know the receipt is real and not already pledged elsewhere. An on-chain registry makes the lien status publicly verifiable and prevents the same lot from being used twice as collateral." },
  { q: "Who can mint a receipt?", a: "Only an address holding the WAREHOUSE_OPERATOR_ROLE. Cooperatives are verified by an admin first, so a receipt can only come from a recognized warehouse." },
  { q: "What happens if a typhoon damages the grain?", a: "An auditor with AUDITOR_ROLE can flag the receipt as impaired with a reason, such as flood intrusion and a filed PCIC claim. That creates a permanent record of the loss for insurance and lending purposes." },
  { q: "Is this live on mainnet?", a: "The registry shown here is deployed on Base Sepolia, a test network, with live sample receipts. It demonstrates the full mint, pledge, redeem and impairment flow." },
  { q: "What is PCIC?", a: "The Philippine Crop Insurance Corporation. Each receipt references a PCIC policy number so the stored commodity's insurance cover is linked to the lot from the moment it is minted." },
];
export default function HomePage() {
  const [activeRole, setActiveRole] = useState<keyof typeof ROLES>("admin");
  const [lcIndex, setLcIndex] = useState<number>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileNav, setMobileNav] = useState(false);
  const [copied, setCopied] = useState(false);

  const contractAddress = "0x553c7B49C7F87187D411701E637f3CE7B4997909";

  const handleCopy = () => {
    navigator.clipboard?.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div id="top" className="min-h-screen bg-[#07120e] text-[#e8f2ec]">
      <ScrollBackdrop />
      <header className="relative z-10 sticky top-0 z-50 bg-[#07120e]/85 backdrop-blur-md border-b border-[#1e3a2e]">
        <div className="max-w-[1180px] mx-auto px-6 h-[68px] flex items-center justify-between gap-5">
          <a href="#top" className="flex items-center gap-3 font-display font-bold text-[19px]">
            <AniLogoMark className="w-[34px] h-[34px]" />
            <span>
              Ani Chain
              <small className="block font-mono-code text-[9px] tracking-[0.16em] text-[#8fa89b] font-normal uppercase">
                Warehouse Receipts on Base
              </small>
            </span>
          </a>
          <nav className="hidden md:flex gap-7 text-sm text-[#8fa89b]">
            <a href="#problem" className="hover:text-[#34d399]">Why</a>
            <a href="#how" className="hover:text-[#34d399]">How it works</a>
            <a href="#registry" className="hover:text-[#34d399]">Registry</a>
            <a href="#roles" className="hover:text-[#34d399]">Roles</a>
            <a href="#lifecycle" className="hover:text-[#34d399]">Lifecycle</a>
            <a href="#tech" className="hover:text-[#34d399]">Tech</a>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link href="/dashboard" className="inline-flex items-center gap-2 bg-[#34d399] hover:bg-[#4ee0a8] text-[#04140d] font-semibold text-[13.5px] px-4 py-2.5 rounded-[9px]">
              Operator Console →
            </Link>
            <button onClick={() => setMobileNav(!mobileNav)} aria-label="Menu" className="md:hidden border border-[#2a4d3d] text-[#e8f2ec] w-10 h-10 rounded-[9px] text-lg">
              ☰
            </button>
          </div>
        </div>
        {mobileNav && (
          <div className="md:hidden bg-[#0c1c16]/55 backdrop-blur-[2px] border-b border-[#1e3a2e] px-6 py-4 flex flex-col gap-3 text-sm text-[#8fa89b]">
            <a href="#problem" onClick={() => setMobileNav(false)}>Why</a>
            <a href="#how" onClick={() => setMobileNav(false)}>How it works</a>
            <a href="#registry" onClick={() => setMobileNav(false)}>Registry</a>
            <a href="#roles" onClick={() => setMobileNav(false)}>Roles</a>
            <a href="#lifecycle" onClick={() => setMobileNav(false)}>Lifecycle</a>
            <a href="#tech" onClick={() => setMobileNav(false)}>Tech</a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section id="hero" className="relative py-20 lg:py-24 overflow-hidden">
          <ScrollReveal keepVisibleAfterEnter>
          <div className="relative max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
            <div>
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399] inline-block" />
                AgriTech · RWA · Base Sepolia
              </div>
              <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[62px] font-bold leading-[1.08] my-5">
                Warehouse receipts that <em className="not-italic text-[#34d399]">banks can trust</em>.
              </h1>
              <p className="text-[17.5px] text-[#b9cdc2] max-w-[520px] mb-8 leading-relaxed">
                Ani Chain turns a farmer&apos;s stored harvest into a verifiable ERC-1155 receipt on Base — so cooperatives can prove what&apos;s in the warehouse, lenders can accept it as collateral, and insurers can track it through calamity.
              </p>
              <div className="flex flex-wrap gap-3.5 mb-9">
                <a href="#registry" className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[10px] font-semibold text-sm bg-[#34d399] text-[#04140d] hover:bg-[#4ee0a8]">
                  Explore the live registry →
                </a>
                <a href="#how" className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[10px] font-semibold text-sm border border-[#2a4d3d] text-[#e8f2ec] hover:border-[#34d399] hover:text-[#34d399]">
                  See how it works
                </a>
              </div>
              <div className="flex flex-wrap gap-8 border-t border-[#1e3a2e] pt-6">
                <div><b className="block font-display text-[26px] font-bold">4</b><span className="text-xs text-[#8fa89b]">Receipts on-chain</span></div>
                <div><b className="block font-display text-[26px] font-bold">14,850 kg</b><span className="text-xs text-[#8fa89b]">Commodity tokenized</span></div>
                <div><b className="block font-display text-[26px] font-bold">ERC-1155</b><span className="text-xs text-[#8fa89b]">Collateral standard</span></div>
                <div><b className="block font-display text-[26px] font-bold">Base</b><span className="text-xs text-[#8fa89b]">Settlement network</span></div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[18px] overflow-hidden border border-[#2a4d3d] bg-gradient-to-br from-[#10241c] via-[#0c1c16] to-[#07120e] aspect-[4/3] p-8 flex flex-col justify-between shadow-2xl relative">
                <div className="relative flex justify-between items-center font-mono-code text-xs text-[#8fa89b]">
                  <span>CDA-ISABELA-001 · VERIFIED WAREHOUSE</span>
                  <span className="text-[#34d399]">REGION II · CAGAYAN VALLEY</span>
                </div>
                <div className="relative my-auto py-6">
                  <div className="font-mono-code text-xs text-[#34d399] mb-2">COLLATERAL ASSET PROOF</div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#e8f2ec] mb-3">
                    Yellow Corn · White Corn · Palay Rice
                  </div>
                  <p className="text-sm text-[#8fa89b] max-w-md">
                    Each physical grain lot is weighed, moisture-tested, insured under PCIC, and locked against double-pledging on Base.
                  </p>
                </div>
              </div>
              <div className="sm:absolute sm:-left-4 sm:bottom-6 mt-4 sm:mt-0 bg-[#10241c]/80 backdrop-blur-md border border-[#2a4d3d] rounded-[12px] px-4 py-3.5 flex items-center gap-3 shadow-xl">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] live-pulse" />
                <div>
                  <b className="block text-[13px] font-display">Receipt #3 · MINTED</b>
                  <span className="text-[11px] text-[#8fa89b] font-mono-code">White Corn · 4,150 kg · 14% moisture</span>
                </div>
              </div>
            </div>
          </div>
                  </ScrollReveal>
        </section>
        <section id="problem" className="py-20 bg-[#0c1c16]/55 backdrop-blur-[2px] border-y border-[#1e3a2e]">
          <ScrollReveal>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> The gap
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">Harvest is real. Collateral isn&apos;t.</h2>
              <p className="text-[#8fa89b] text-base">Filipino farmers store grain in warehouses, but the paper receipt that proves it is easy to forge, hard to verify, and rarely accepted by lenders.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { num: "01 / PAPER", title: "Receipts are unverifiable", desc: "A warehouse receipt is a piece of paper. Lenders can't confirm the weight, moisture, or whether the same lot was already pledged somewhere else." },
                { num: "02 / CREDIT", title: "Stored grain can't be borrowed against", desc: "Without a trusted lien record, a cooperative's harvest sits idle while farmers wait for cash — or turn to informal lenders at punishing rates." },
                { num: "03 / RISK", title: "Calamity wipes the record", desc: "When a typhoon floods a warehouse, nobody can prove what was lost, when, or how much — so insurance claims stall and lenders absorb the shock." },
              ].map((card) => (
                <div key={card.num} className="bg-[#10241c]/80 backdrop-blur-md border border-[#1e3a2e] hover:border-[#2a4d3d] rounded-[14px] p-6 transition-all">
                  <div className="font-mono-code text-xs text-[#f5b942] tracking-widest">{card.num}</div>
                  <h3 className="font-display text-[19px] font-semibold mt-3.5 mb-2.5">{card.title}</h3>
                  <p className="text-sm text-[#8fa89b]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
                  </ScrollReveal>
        </section>

        <section id="how" className="py-20">
          <ScrollReveal>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> The mechanism
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">One receipt, four trusted steps.</h2>
              <p className="text-[#8fa89b] text-base">Every lot gets a token ID, a QR sack tag, and an on-chain state that only authorized roles can change.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { num: "01", title: "Deposit", desc: "A farmer delivers grain to a verified cooperative warehouse. Weight and moisture are measured and recorded.", tag: "OFF-CHAIN WEIGH-IN" },
                { num: "02", title: "Mint", desc: "The warehouse operator mints an ERC-1155 receipt tied to the cooperative, commodity, net weight, moisture and PCIC policy.", tag: "TOKEN #N · MINTED" },
                { num: "03", title: "Pledge", desc: "The farmer pledges the receipt as collateral. The lien is visible on-chain, so the same lot can't be double-pledged.", tag: "PLEDGED AS COLLATERAL" },
                { num: "04", title: "Redeem", desc: "After the loan settles, the receipt is burned and the grain is released. The full history stays auditable.", tag: "REDEEMED · BURNED" },
              ].map((s) => (
                <div key={s.num} className="relative bg-[#10241c]/80 backdrop-blur-md border border-[#1e3a2e] rounded-[14px] p-6 overflow-hidden">
                  <span className="absolute top-3.5 right-4 font-mono-code text-[34px] font-semibold text-[#34d399]/12">{s.num}</span>
                  <h3 className="font-display text-[17px] font-semibold mb-2 mt-2">{s.title}</h3>
                  <p className="text-[13.5px] text-[#8fa89b]">{s.desc}</p>
                  <span className="inline-block mt-3.5 font-mono-code text-[10.5px] tracking-wider text-[#34d399] border border-[#34d399]/30 px-2 py-0.5 rounded-[5px]">{s.tag}</span>
                </div>
              ))}
            </div>
          </div>
                  </ScrollReveal>
        </section>

        <section id="registry" className="py-20 bg-[#0c1c16]/55 backdrop-blur-[2px] border-y border-[#1e3a2e]">
          <ScrollReveal keepVisibleAfterEnter>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> Live on-chain registry
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">Inspect any warehouse receipt.</h2>
              <p className="text-[#8fa89b] text-base">Filter by status, click any row on Base Sepolia, and inspect or scan the printable Warehouse Lot Tag.</p>
            </div>
            <LandingRegistry />
          </div>
                  </ScrollReveal>
        </section>

        <section id="roles" className="py-20">
          <ScrollReveal>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> Permissioned by design
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">Four roles, one shared ledger.</h2>
              <p className="text-[#8fa89b] text-base">Ani Chain uses on-chain roles so each party can do exactly what they&apos;re accountable for — and nothing more.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
              <div className="flex lg:flex-col gap-2 overflow-x-auto pb-1">
                {(Object.keys(ROLES) as Array<keyof typeof ROLES>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveRole(key)}
                    className={`text-left rounded-[11px] px-4 py-4 border transition-all min-w-[180px] cursor-pointer ${
                      activeRole === key ? "border-[#34d399] bg-[#34d399]/8" : "bg-[#10241c]/80 backdrop-blur-md border-[#1e3a2e] hover:border-[#2a4d3d]"
                    }`}
                  >
                    <b className="block font-display text-[15px] mb-0.5">{ROLES[key].title}</b>
                    <span className="text-xs text-[#8fa89b]">
                      {key === "admin" && "Verifies cooperatives"}
                      {key === "operator" && "Mints & updates receipts"}
                      {key === "farmer" && "Pledges, settles, redeems"}
                      {key === "auditor" && "Flags calamity impairment"}
                    </span>
                  </button>
                ))}
              </div>
              <div className="bg-[#10241c]/80 backdrop-blur-md border border-[#2a4d3d] rounded-[16px] p-7">
                <h3 className="font-display text-2xl font-bold mb-2">{ROLES[activeRole].title}</h3>
                <p className="text-[15px] text-[#8fa89b] mb-6 max-w-[560px]">{ROLES[activeRole].desc}</p>
                <div className="grid gap-3">
                  {ROLES[activeRole].actions.map((act, idx) => (
                    <div key={act.t} className="flex gap-3.5 items-start bg-[#0c1c16]/55 backdrop-blur-[2px] border border-[#1e3a2e] rounded-[10px] p-4">
                      <span className="flex-none w-6 h-6 rounded-[7px] bg-[#34d399]/12 text-[#34d399] font-mono-code text-xs grid place-items-center font-semibold">
                        {idx + 1}
                      </span>
                      <div>
                        <b className="block text-[14.5px] mb-0.5">{act.t}</b>
                        <p className="text-[13px] text-[#8fa89b]">{act.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
                  </ScrollReveal>
        </section>
        <section id="lifecycle" className="py-20 bg-[#0c1c16]/55 backdrop-blur-[2px] border-y border-[#1e3a2e]">
          <ScrollReveal>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> Follow one lot
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">From sack to settlement.</h2>
              <p className="text-[#8fa89b] text-base">Step through the lifecycle of a single receipt and see which role acts at each stage.</p>
            </div>
            <div className="bg-[#10241c]/80 backdrop-blur-md border border-[#2a4d3d] rounded-[18px] p-7">
              <div className="flex items-center overflow-x-auto pb-2 mb-7">
                {STAGES.map((st, idx) => {
                  const isDone = idx < lcIndex;
                  const isCurrent = idx === lcIndex;
                  return (
                    <div key={st.label} onClick={() => setLcIndex(idx)} className="flex-1 min-w-[110px] text-center relative cursor-pointer">
                      <div className={`w-11 h-11 rounded-full mx-auto mb-2.5 grid place-items-center border font-mono-code text-[13px] relative z-10 ${isCurrent ? "bg-[#34d399] border-[#34d399] text-[#04140d] font-bold" : isDone ? "bg-[#34d399]/15 border-[#34d399] text-[#34d399]" : "bg-[#0c1c16]/55 backdrop-blur-[2px] border-[#2a4d3d] text-[#8fa89b]"}`}>
                        {idx + 1}
                      </div>
                      <div className={`text-xs font-medium ${isCurrent || isDone ? "text-[#e8f2ec]" : "text-[#8fa89b]"}`}>{st.label}</div>
                    </div>
                  );
                })}
              </div>
              <div className="bg-[#0c1c16]/55 backdrop-blur-[2px] border border-[#1e3a2e] rounded-[12px] p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                <div>
                  <div className="font-mono-code text-[11px] text-[#34d399] tracking-widest uppercase mb-1.5">{STAGES[lcIndex].who}</div>
                  <h4 className="font-display text-lg font-semibold mb-1.5">{STAGES[lcIndex].title}</h4>
                  <p className="text-sm text-[#8fa89b] max-w-[620px]">{STAGES[lcIndex].desc}</p>
                </div>
                <div className="flex gap-2.5 flex-none">
                  <button onClick={() => setLcIndex((i) => Math.max(0, i - 1))} disabled={lcIndex === 0} className="bg-[#07120e] border border-[#2a4d3d] hover:border-[#34d399] disabled:opacity-35 rounded-[9px] px-4 py-2.5 text-[13px] cursor-pointer">← Back</button>
                  <button onClick={() => setLcIndex((i) => Math.min(STAGES.length - 1, i + 1))} disabled={lcIndex === STAGES.length - 1} className="bg-[#07120e] border border-[#2a4d3d] hover:border-[#34d399] disabled:opacity-35 rounded-[9px] px-4 py-2.5 text-[13px] cursor-pointer">Next →</button>
                </div>
              </div>
            </div>
          </div>
                  </ScrollReveal>
        </section>

        <section id="tech" className="py-20">
          <ScrollReveal>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> Under the hood
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">Built on Base, auditable by anyone.</h2>
              <p className="text-[#8fa89b] text-base">Ani Chain is a permissioned ERC-1155 registry deployed on Base Sepolia, with role-based access control and a public read path.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#10241c]/80 backdrop-blur-md border border-[#1e3a2e] rounded-[16px] p-7">
                <h3 className="font-display text-[19px] font-semibold mb-4">Contract</h3>
                <div className="flex justify-between gap-4 py-2.5 border-b border-[#1e3a2e] text-[13.5px]"><span className="text-[#8fa89b]">Network</span><b className="font-mono-code text-xs font-medium">Base Sepolia (84532)</b></div>
                <div className="flex justify-between gap-4 py-2.5 border-b border-[#1e3a2e] text-[13.5px]"><span className="text-[#8fa89b]">Standard</span><b className="font-mono-code text-xs font-medium">ERC-1155</b></div>
                <div className="flex justify-between gap-4 py-2.5 border-b border-[#1e3a2e] text-[13.5px]"><span className="text-[#8fa89b]">Access control</span><b className="font-mono-code text-xs font-medium text-right">DEFAULT_ADMIN · WAREHOUSE_OPERATOR · AUDITOR</b></div>
                <div className="flex justify-between gap-4 py-2.5 text-[13.5px]"><span className="text-[#8fa89b]">Receipt states</span><b className="font-mono-code text-xs font-medium text-right">MINTED · PLEDGED · REDEEMED · IMPAIRED</b></div>
                <div className="flex items-center gap-2.5 bg-[#0c1c16]/55 backdrop-blur-[2px] border border-[#1e3a2e] rounded-[9px] p-3 mt-4">
                  <code className="font-mono-code text-[11.5px] text-[#34d399] flex-1 break-all">{contractAddress}</code>
                  <button onClick={handleCopy} className="bg-[#34d399]/12 border border-[#34d399]/30 text-[#34d399] rounded-[7px] px-3 py-1.5 text-[11.5px] font-mono-code cursor-pointer">{copied ? "Copied!" : "Copy"}</button>
                </div>
              </div>
              <div className="bg-[#10241c]/80 backdrop-blur-md border border-[#1e3a2e] rounded-[16px] p-7">
                <h3 className="font-display text-[19px] font-semibold mb-4">What the chain proves</h3>
                <ul className="grid gap-3 text-sm text-[#c3d5cb]">
                  {[
                    "Each receipt is a unique token ID tied to one physical lot.",
                    "Weight, moisture, cooperative and PCIC policy are written at mint.",
                    "Pledging changes state on-chain — no silent double-pledge.",
                    "Post-drying metrics can be updated by the operator, with history.",
                    "Auditors can flag impairment when calamity hits, preserving the claim trail.",
                    "Redemption burns the token, closing the lot's lifecycle.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3"><span className="text-[#34d399] font-mono-code">→</span><span>{item}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
                  </ScrollReveal>
        </section>

        <section id="faq" className="py-20 bg-[#0c1c16]/55 backdrop-blur-[2px] border-t border-[#1e3a2e]">
          <ScrollReveal keepVisibleAfterEnter>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="max-w-[640px] mb-11">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] flex items-center gap-2.5">
                <span className="w-[22px] h-[1px] bg-[#34d399]" /> Questions
              </div>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">What people ask first.</h2>
            </div>
            <div className="grid gap-2.5 max-w-[820px]">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="bg-[#10241c]/80 backdrop-blur-md border border-[#1e3a2e] rounded-[12px] overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full text-left px-5 py-4 font-display text-[15.5px] font-medium flex justify-between items-center gap-4 cursor-pointer">
                    <span>{item.q}</span>
                    <span className={`text-[#34d399] font-mono-code text-lg transition-transform ${openFaq === idx ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {openFaq === idx && <div className="px-5 pb-5 text-sm text-[#8fa89b] max-w-[700px]">{item.a}</div>}
                </div>
              ))}
            </div>
          </div>
                  </ScrollReveal>
        </section>

        <section className="py-20">
          <div className="max-w-[1180px] mx-auto px-6">
            <div className="rounded-[20px] p-9 sm:p-14 text-center border border-[#34d399]/25 bg-gradient-to-br from-[#34d399]/12 to-[#10b981]/5">
              <div className="font-mono-code text-[11px] tracking-[0.18em] uppercase text-[#34d399] mb-4">For cooperatives, lenders &amp; insurers</div>
              <h2 className="font-display text-3xl sm:text-[38px] font-bold mb-3.5">Make stored harvest count.</h2>
              <p className="text-[#b9cdc2] max-w-[560px] mx-auto mb-7 text-base">If you run a warehouse, lend against agricultural collateral, or insure crops, Ani Chain gives you a shared, verifiable record of what&apos;s in storage.</p>
              <div className="flex flex-wrap gap-3.5 justify-center">
                <a href="#registry" className="px-5 py-3.5 rounded-[10px] font-semibold text-sm bg-[#34d399] text-[#04140d] hover:bg-[#4ee0a8]">Inspect the registry</a>
                <Link href="/dashboard" className="px-5 py-3.5 rounded-[10px] font-semibold text-sm border border-[#2a4d3d] text-[#e8f2ec] hover:border-[#34d399] hover:text-[#34d399]">Open Operator Console</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#1e3a2e] py-10 text-[#8fa89b] text-[13px]">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-wrap justify-between gap-5 items-center">
          <div className="flex items-center gap-2.5 font-display font-bold text-base text-[#e8f2ec]">
            <AniLogoMark className="w-7 h-7" />
            <span>Ani Chain</span>
          </div>
          <div className="font-mono-code text-[11px]">
            ERC-1155 Agricultural Warehouse Receipts · Base Sepolia
          </div>
        </div>
      </footer>
    </div>
  );
}

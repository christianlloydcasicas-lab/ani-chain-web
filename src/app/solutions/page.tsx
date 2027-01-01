"use client";

import React, { useState } from "react";
import { Lang } from "@/lib/landingContent";
import { SOLUTIONS_TL } from "@/lib/solutionsContent";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { AniLogoMark } from "@/components/AniLogoMark";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HexPortrait } from "@/components/HexPortrait";

export default function SolutionsPage() {
  const [lang, setLang] = useState<Lang>("en");
  const isTl = lang === "tl";
  return (
    <div className="min-h-screen bg-[#f6faf7] text-[#09452C]">
      <Navbar lang={lang} setLang={setLang} />

      <main>
        {/* Hero Header */}
        <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-[#eef6f1] border-b border-[#d9e6de]">
          <div className="max-w-[1040px] mx-auto px-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dcfce7] border border-[#bbf7d0] font-mono-code text-xs font-semibold uppercase text-[#09452C]">
              {isTl ? SOLUTIONS_TL.badge : "AniChain For Every Stakeholder"}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight text-[#09452C]">
              {isTl ? SOLUTIONS_TL.heroLead : "Built for "}<span className="text-[#0DA86B]">{isTl ? SOLUTIONS_TL.heroEm : "Cooperatives, Rural Banks & Auditors"}</span>.
            </h1>
            <p className="text-lg text-[#365343] max-w-[720px] leading-relaxed">
              {isTl ? SOLUTIONS_TL.heroDesc : "Every participant in the Philippine grain value chain interacts with the same tamper-evident warehouse receipt—with role-specific controls that fit existing workflows."}
            </p>
          </div>
        </section>

        {/* 1. Cooperatives & Farmers */}
        <section id="coops" className="py-16 bg-white border-b border-[#d9e6de] scroll-mt-20">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                  {isTl ? SOLUTIONS_TL.coopsTag : "01 · Cooperatives & Farmers"}
                </div>
                <h2 className="font-display text-3xl font-bold mb-4">
                  {isTl ? SOLUTIONS_TL.coopsTitle : "Turn Harvested Grain Into Bank-Ready Collateral Without Crypto Complexity"}
                </h2>
                <p className="text-[#365343] leading-relaxed mb-5">
                  {isTl ? SOLUTIONS_TL.coopsDesc : "Farmers never need a crypto wallet, seed phrase, or gas fees. Cooperative staff log weigh-in tickets and moisture readings once, generating an instant digital quedan and printable QR sack tag."}
                </p>
                <ul className="space-y-2.5 text-sm text-[#365343]">
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.coopsBullets[0] : "Mobile-friendly weigh-in & moisture logging (`13%–14%`)"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.coopsBullets[1] : "Printable QR lot tags for physical warehouse sack stacks"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.coopsBullets[2] : "Faster working-capital loan approvals at partner rural banks"}</li>
                </ul>
              </div>
              <div className="space-y-5">
                <HexPortrait src="/images/coop-farmers.png" alt="Filipino cooperative farmers with harvested grain sacks" badge="CDA-ISABELA-001 · COOP" accent="green" />
                <div className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[18px] p-7">
                <div className="font-mono-code text-xs text-[#0DA86B] font-bold mb-2">{isTl ? SOLUTIONS_TL.coopsCardTag : "COOP WORKFLOW SNAPSHOT"}</div>
                <div className="font-display text-xl font-bold mb-3">{isTl ? SOLUTIONS_TL.coopsCardTitle : "From Scale Ticket to QR Lot Tag in 60 Seconds"}</div>
                <p className="text-sm text-[#4b6658] leading-relaxed mb-4">
                  {isTl ? SOLUTIONS_TL.coopsCardDesc : "Each minted receipt binds the farmer’s cooperative ID, commodity variety (Yellow Corn, White Corn, Palay), net weight, and PCIC policy number into a single verifiable record."}
                </p>
                <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0DA86B] hover:text-[#09452C]">
                  {isTl ? SOLUTIONS_TL.coopsCardCta : "Try Warehouse Minting in Console →"}
                </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 2. Rural Banks & Lenders */}
        <section id="banks" className="py-16 bg-[#f6faf7] border-b border-[#d9e6de] scroll-mt-20">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="order-2 lg:order-1 space-y-5">
                <HexPortrait src="/images/rural-bank.png" alt="Philippine rural bank branch facade" badge="RA 11057 · RURAL BANK" accent="amber" />
                <div className="bg-white border border-[#bdd3c6] rounded-[18px] p-7 shadow-xs">
                <div className="font-mono-code text-xs text-[#b45309] font-bold mb-2">{isTl ? SOLUTIONS_TL.banksCardTag : "CREDIT RISK PROTECTION"}</div>
                <div className="font-display text-xl font-bold mb-3">{isTl ? SOLUTIONS_TL.banksCardTitle : "Cryptographic Lien Lock (`PLEDGED` State)"}</div>
                <p className="text-sm text-[#4b6658] leading-relaxed mb-4">
                  {isTl ? SOLUTIONS_TL.banksCardDesc : "Once a rural bank locks a receipt as collateral, the smart contract blocks any second pledge or warehouse withdrawal until the lender explicitly releases the lien upon loan repayment."}
                </p>
                <Link href="/verify" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0DA86B] hover:text-[#09452C]">
                  {isTl ? SOLUTIONS_TL.banksCardCta : "Open Public Quedan Verifier →"}
                </Link>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                  {isTl ? SOLUTIONS_TL.banksTag : "02 · Rural Banks & Lenders"}
                </div>
                <h2 className="font-display text-3xl font-bold mb-4">
                  {isTl ? SOLUTIONS_TL.banksTitle : "Verify Collateral Authenticity & Lien Priority in Seconds"}
                </h2>
                <p className="text-[#365343] leading-relaxed mb-5">
                  {isTl ? SOLUTIONS_TL.banksDesc : "Eliminate phone-tag with distant warehouses and prevent duplicate financing across competing lenders. Loan officers scan a QR tag or enter a receipt ID to verify live collateral status before disbursing pesos."}
                </p>
                <ul className="space-y-2.5 text-sm text-[#365343]">
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.banksBullets[0] : "Instant confirmation that a receipt is `MINTED` and unencumbered"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.banksBullets[1] : "Exclusive bank custody lock (`PLEDGED`) aligned with RA 11057"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.banksBullets[2] : "Direct verification of active PCIC crop insurance policy numbers"}</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. PCIC & Field Auditors */}
        <section id="auditors" className="py-16 bg-white border-b border-[#d9e6de] scroll-mt-20">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                  {isTl ? SOLUTIONS_TL.auditorsTag : "03 · PCIC & Field Auditors"}
                </div>
                <h2 className="font-display text-3xl font-bold mb-4">
                  {isTl ? SOLUTIONS_TL.auditorsTitle : "Immutable Pre-Calamity Stock Proof & Impairment Logs"}
                </h2>
                <p className="text-[#365343] leading-relaxed mb-5">
                  {isTl ? SOLUTIONS_TL.auditorsDesc : "When typhoons or flooding strike Cagayan Valley or Visayas warehouses, adjusters need indisputable proof of stored grain volume prior to the event. AniChain timestamps every deposit and lets authorized auditors flag verified damage (`IMPAIRED`)."}
                </p>
                <ul className="space-y-2.5 text-sm text-[#365343]">
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.auditorsBullets[0] : "Timestamped pre-typhoon deposit records linked to PCIC policy IDs"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.auditorsBullets[1] : "Dedicated `AUDITOR_ROLE` for transparent calamity impairment tagging"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.auditorsBullets[2] : "Real-time visibility for both cooperative and lending bank"}</li>
                </ul>
              </div>
              <div className="space-y-5">
                <HexPortrait src="/images/pcic-office.png" alt="Philippine Crop Insurance Corporation regional office" badge="PCIC · REGION II AUDIT" accent="dark" />
                <div className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[18px] p-7">
                <div className="font-mono-code text-xs text-[#09452C] font-bold mb-2">{isTl ? SOLUTIONS_TL.auditorsCardTag : "AUDIT & CLAIMS TELEMETRY"}</div>
                <div className="font-display text-xl font-bold mb-3">{isTl ? SOLUTIONS_TL.auditorsCardTitle : "Verifiable Chain of Custody"}</div>
                <p className="text-sm text-[#4b6658] leading-relaxed">
                  {isTl ? SOLUTIONS_TL.auditorsCardDesc : "Every state transition (`MINTED → PLEDGED → IMPAIRED` or `REDEEMED`) emits an immutable Base event log—eliminating backdated paper entries during insurance claims."}
                </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 4. Warehouse Operators */}
        <section id="operators" className="py-16 bg-[#f6faf7] scroll-mt-20">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="order-2 lg:order-1 space-y-5">
                <HexPortrait src="/images/hero-warehouse.png" alt="Philippine grain warehouse inventory" badge="ACT 2137 · WAREHOUSE" accent="green" />
                <div className="bg-white border border-[#bdd3c6] rounded-[18px] p-7 shadow-xs">
                <div className="font-mono-code text-xs text-[#0DA86B] font-bold mb-2">{isTl ? SOLUTIONS_TL.opsCardTag : "CUSTODY & RELEASE GATE"}</div>
                <div className="font-display text-xl font-bold mb-3">{isTl ? SOLUTIONS_TL.opsCardTitle : "Zero Unauthorized Grain Release"}</div>
                <p className="text-sm text-[#4b6658] leading-relaxed mb-4">
                  {isTl ? SOLUTIONS_TL.opsCardDesc : "Warehousemen see immediately whether a sack stack is locked by a bank lien before releasing grain to a buyer or miller, protecting the warehouse from Act No. 2137 liability."}
                </p>
                <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0DA86B] hover:text-[#09452C]">
                  {isTl ? SOLUTIONS_TL.opsCardCta : "Explore Operator Actions →"}
                </Link>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                  {isTl ? SOLUTIONS_TL.opsTag : "04 · Warehouse Operators"}
                </div>
                <h2 className="font-display text-3xl font-bold mb-4">
                  {isTl ? SOLUTIONS_TL.opsTitle : "Post-Drying Shrinkage Logs & Bank-Gated Release"}
                </h2>
                <p className="text-[#365343] leading-relaxed mb-5">
                  {isTl ? SOLUTIONS_TL.opsDesc : "Maintain accurate net dry-weight records and enforce strict release rules. Once the lender marks a loan settled, the operator executes final redemption (`REDEEMED`) to close out the lot cleanly."}
                </p>
                <ul className="space-y-2.5 text-sm text-[#365343]">
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.opsBullets[0] : "Clear separation between `WAREHOUSE_OPERATOR` and `DEFAULT_ADMIN`"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.opsBullets[1] : "Instant QR scan lookup on any warehouse smartphone"}</li>
                  <li className="flex gap-2.5"><span className="text-[#0DA86B] font-bold">✓</span> {isTl ? SOLUTIONS_TL.opsBullets[2] : "Full audit trail from harvest intake to final buyer release"}</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </section>
        {/* 5. Dark-Green Verification Primitives (Dimitra Authority Pattern) */}
        <section className="py-16 lg:py-20 bg-[#09452C] text-white border-t border-[#1e3a2e]">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6 space-y-10">
              <div className="max-w-[680px]">
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#A7F3D0] mb-2">
                  {isTl ? SOLUTIONS_TL.infraTag : "Shared Verification Infrastructure"}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                  {isTl ? SOLUTIONS_TL.infraTitle : "What AniChain Enables Across Every Grain Lot"}
                </h2>
                <p className="text-[#d1fae5]/90 leading-relaxed">
                  {isTl ? SOLUTIONS_TL.infraDesc : "One standardized digital warehouse receipt generates reusable cryptographic evidence across cooperative warehousing, rural bank underwriting, and PCIC claims verification."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(isTl ? SOLUTIONS_TL.primitives : [
                  { title: "CDA Cooperative Accreditation", desc: "Only verified CDA cooperatives can issue receipts on-chain." },
                  { title: "Act No. 2137 Quedan & Lien Log", desc: "Binds physical Paper Quedan # and prior warehouse storage liens (PHP)." },
                  { title: "Net Dry Weight & Moisture Audit", desc: "Tracks intake weight and post-drying shrinkage (12%–14% moisture)." },
                  { title: "Enforceable Bank Collateral Locks", desc: "Cryptographic PLEDGED lock blocks duplicate loans or early release." },
                  { title: "PCIC Policy & Calamity Freeze", desc: "Links crop insurance policies and logs auditor-verified impairment." },
                  { title: "Zero-Wallet QR & Base Proof", desc: "Any phone scans the sack tag to verify live Base Sepolia status." },
                ]).map((item) => (
                  <div key={item.title} className="rounded-[16px] bg-white/8 border border-white/15 p-5">
                    <div className="flex items-center gap-2 font-display font-bold text-base text-white mb-1.5">
                      <span className="text-[#34d399]">✓</span> {item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#d1fae5]/80 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-[14px] bg-white/10 border border-white/20 px-5 py-4 text-xs sm:text-sm text-[#ecfdf5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span>
                  <strong className="text-[#A7F3D0]">{isTl ? SOLUTIONS_TL.bannerLead : "Built for governance, not experimentation:"}</strong> {isTl ? SOLUTIONS_TL.bannerBody : "Evidence is recorded once at weigh-in and reused across lending, insurance, and regulatory audits."}
                </span>
                <Link
                  href="/dashboard"
                  className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-xs bg-white text-[#09452C] hover:bg-[#ecfdf5] transition-colors"
                >
                  {isTl ? SOLUTIONS_TL.bannerCta : "Open Live Pilot Console →"}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 6. Institutional Tagline Banner */}
        <section className="py-14 bg-white border-t border-[#d9e6de]">
          <div className="max-w-[1040px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#0DA86B] mb-1">
                {isTl ? SOLUTIONS_TL.ctaTag : "Verified harvests, unlocked capital."}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#09452C]">
                {isTl ? SOLUTIONS_TL.ctaTitle : "Ready to evaluate AniChain for your cooperative or rural bank?"}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-[#09452C] text-white hover:bg-[#0DA86B] transition-colors"
              >
                {isTl ? SOLUTIONS_TL.ctaPrimary : "Launch Pilot Console →"}
              </Link>
              <Link
                href="/verify"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm border border-[#bdd3c6] text-[#09452C] hover:border-[#0DA86B] transition-colors"
              >
                {isTl ? SOLUTIONS_TL.ctaSecondary : "Verify Quedan #1"}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0b1f16] border-t border-[#1e3a2e] py-10 text-[#c8ddd2] text-sm">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-center">
          <div className="flex items-center gap-2.5 font-display font-bold text-base">
            <AniLogoMark className="w-8 h-8" variant="inverse" />
            <span>
              <span className="text-white">Ani</span>
              <span className="text-[#A7F3D0]">Chain</span>
            </span>
          </div>
          <div className="font-mono-code text-xs text-[#8fa89b]">
            {isTl ? SOLUTIONS_TL.footerText : "© 2026 AniChain Labs · Built for Philippine Agri-Finance"}
          </div>
        </div>
      </footer>
    </div>
  );
}

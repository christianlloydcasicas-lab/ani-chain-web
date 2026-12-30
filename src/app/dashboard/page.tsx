"use client";

import React, { useState } from "react";
import Link from "next/link";
import LandingRegistry from "@/components/LandingRegistry";
import { PilotPacketModal } from "@/components/PilotPacketModal";
import { AniLogoMark } from "@/components/AniLogoMark";
import { Navbar } from "@/components/Navbar";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LANDING_COPY, Lang } from "@/lib/landingContent";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeRole, setActiveRole] = useState<"admin" | "operator" | "farmerLender" | "auditor">("admin");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileNav, setMobileNav] = useState(false);
  const [copied, setCopied] = useState(false);
  const [packetOpen, setPacketOpen] = useState(false);

  const t = LANDING_COPY[lang];
  const contractAddress = "0x553c7B49C7F87187D411701E637f3CE7B4997909";

  const handleCopy = () => {
    navigator.clipboard?.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f6faf7] text-[#09452C]">
      <PilotPacketModal open={packetOpen} onClose={() => setPacketOpen(false)} />

      {/* Top Testnet Prototype Banner */}
      <div className="relative z-50 bg-[#09452C] border-b border-[#0DA86B]/40 px-4 py-2 text-center font-mono-code text-xs text-[#ecfdf5]">
        <span className="inline-block w-2 h-2 rounded-full bg-[#fbbf24] mr-2 align-middle" />
        {t.demoBanner}
      </div>

      <Navbar lang={lang} setLang={setLang} />

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="relative py-16 lg:py-24 bg-gradient-to-b from-white via-[#f6faf7] to-[#eef6f1] overflow-hidden">
          <ScrollReveal keepVisibleAfterEnter>
            <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#dcfce7] border border-[#bbf7d0] font-mono-code text-xs font-semibold tracking-[0.08em] uppercase text-[#09452C]">
                  <span className="w-2 h-2 rounded-full bg-[#0DA86B]" />
                  {t.heroTag}
                </div>
                <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[60px] font-bold leading-[1.08] my-5 text-[#09452C]">
                  {t.heroTitleLead}<em className="not-italic text-[#0DA86B]">{t.heroTitleEm}</em>.
                </h1>
                <p className="text-[17px] text-[#365343] max-w-[540px] mb-8 leading-relaxed">
                  {t.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-3.5 mb-10">
                  <a
                    href="#registry"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[11px] font-semibold text-sm bg-[#0DA86B] text-white hover:bg-[#09452C] shadow-sm transition-all"
                  >
                    {t.ctaPrimary}
                  </a>
                  <a
                    href="#flow"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[11px] font-semibold text-sm bg-white border border-[#bdd3c6] text-[#09452C] hover:border-[#0DA86B] hover:text-[#0DA86B] transition-all"
                  >
                    {t.ctaSecondary}
                  </a>
                  <button
                    type="button"
                    onClick={() => setPacketOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[11px] font-semibold text-sm border border-[#fcd34d] bg-[#fffbeb] text-[#92400e] hover:bg-[#fef3c7] cursor-pointer transition-all"
                  >
                    Pilot Packet (PDF)
                  </button>
                </div>

                {/* Clean Metric Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#d9e6de] pt-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <b className="font-display text-[28px] font-bold text-[#09452C]"><AnimatedCounter target={4} /></b>
                      <span className="font-mono-code text-[10px] font-semibold px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] border border-[#fcd34d]">
                        {t.sampleBadge}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-[#4b6658]">{t.stat1Label}</span>
                  </div>
                  <div>
                    <b className="block font-display text-[28px] font-bold text-[#09452C]">{t.stat2Value}</b>
                    <span className="text-xs font-medium text-[#4b6658] leading-snug block">{t.stat2Label}</span>
                  </div>
                  <div>
                    <b className="block font-display text-[28px] font-bold text-[#09452C]">{t.stat3Value}</b>
                    <span className="text-sm font-medium text-[#4b6658]">{t.stat3Label}</span>
                  </div>
                </div>
              </div>

              {/* Collateral Proof Card with Brand Banner */}
              <div className="relative">
                <div className="relative rounded-[20px] overflow-hidden border border-[#bdd3c6] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-xl shadow-[#09452C]/8 animate-float-slow">
                  <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#0DA86B] to-transparent shadow-[0_0_12px_#0DA86B] animate-scan-sweep z-20" />
                  <div className="flex flex-wrap justify-between items-center gap-2 font-mono-code text-xs font-semibold text-[#4b6658]">
                    <span>
                      CDA-ISABELA-001 · <span className="text-[#b45309]">{t.sampleBadge}</span>
                    </span>
                    <span className="text-[#09452C] bg-[#dcfce7] px-2.5 py-0.5 rounded-full">
                      REGION II · CAGAYAN VALLEY
                    </span>
                  </div>

                  {/* AniChain Brand Banner Lockup */}
                  <div className="mt-5 mb-2 rounded-[14px] bg-[#f8fbf9] border border-[#e3efe8] py-4 px-5 flex items-center justify-center gap-3.5">
                    <AniLogoMark className="w-11 h-11" />
                    <div className="font-display text-3xl font-bold tracking-tight">
                      <span className="text-[#09452C]">Ani</span>
                      <span className="text-[#0DA86B]">Chain</span>
                    </div>
                  </div>

                  <div className="my-5">
                    <div className="font-mono-code text-xs font-bold tracking-wider text-[#0DA86B] mb-2">
                      COLLATERAL ASSET PROOF
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#09452C] mb-3">
                      Yellow Corn · White Corn · Palay Rice
                    </div>
<p className="text-sm text-[#365343] leading-relaxed">
                      Each physical grain lot is weighed, moisture-tested, linked to a sample PCIC policy (<code className="text-[#b45309] font-semibold">PCIC-R02-2026-00X</code>), and locked against double-pledging.
                    </p>
                  </div>
                  <div className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[14px] px-4 py-3.5 flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] live-pulse" />
                    <div>
                      <b className="block text-sm font-display text-[#0f2419]">Sample Receipt #3 · ACTIVE (MINTED)</b>
                      <span className="text-xs text-[#4b6658] font-mono-code">White Corn · 4,150 kg · 14% moisture</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Problem / Value Gap Section */}
        <section id="problem" className="py-20 bg-white border-y border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="max-w-[660px] mb-11">
                <div className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#15803d] flex items-center gap-2.5">
                  <span className="w-[22px] h-[2px] bg-[#15803d]" /> {t.gapTag}
                </div>
                <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5 text-[#0f2419]">{t.gapTitle}</h2>
                <p className="text-[#365343] text-base leading-relaxed">{t.gapDesc}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.gaps.map((card, idx) => (
                  <div key={card.num} className={`bg-[#f6faf7] border border-[#d9e6de] hover:border-[#0DA86B] hover:-translate-y-1 hover:shadow-md rounded-[16px] p-6 transition-all duration-300 shadow-xs animate-fade-up stagger-${idx + 1}`}>
                    <div className="font-mono-code text-xs font-bold text-[#b45309] tracking-widest">{card.num}</div>
                    <h3 className="font-display text-[19px] font-bold mt-3.5 mb-2.5 text-[#0f2419]">{card.title}</h3>
                    <p className="text-sm text-[#365343] leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 5-Step Flow Section */}
        <section id="flow" className="py-20 bg-[#f6faf7]">
          <ScrollReveal>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="max-w-[660px] mb-11">
                <div className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#15803d] flex items-center gap-2.5">
                  <span className="w-[22px] h-[2px] bg-[#15803d]" /> {t.flowTag}
                </div>
                <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5 text-[#0f2419]">{t.flowTitle}</h2>
                <p className="text-[#365343] text-base leading-relaxed">{t.flowDesc}</p>
              </div>
              <div className="bg-white border border-[#bdd3c6] rounded-[20px] p-6 sm:p-8 shadow-sm">
                <div className="mb-5">
                  <div className="flex justify-between font-mono-code text-[11px] font-semibold text-[#4b6658] mb-2">
                    <span>CUSTODY LIFECYCLE PROGRESS</span>
                    <span className="text-[#0DA86B]">STEP {stepIdx + 1} OF {t.stages.length}</span>
                  </div>
                  <div className="w-full h-2 bg-[#e5efe9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#09452C] to-[#0DA86B] rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${((stepIdx + 1) / t.stages.length) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-7">
                  {t.stages.map((st, idx) => {
                    const isCurrent = idx === stepIdx;
                    const isDone = idx < stepIdx;
                    return (
                      <button
                        key={st.label}
                        onClick={() => setStepIdx(idx)}
                        className={`text-left rounded-[12px] p-4 border transition-all cursor-pointer ${
                          isCurrent
                            ? "bg-[#15803d] border-[#15803d] text-white shadow-sm"
                            : isDone
                            ? "bg-[#dcfce7]/60 border-[#86efac] text-[#14532d]"
                            : "bg-[#f6faf7] border-[#d9e6de] text-[#365343] hover:border-[#15803d]"
                        }`}
                      >
                        <div className={`font-mono-code text-xs font-bold mb-1 ${isCurrent ? "text-[#bbf7d0]" : "text-[#15803d]"}`}>
                          {st.label}
                        </div>
                        <div className="text-xs font-medium leading-snug">{st.title}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="bg-[#f6faf7] border border-[#d9e6de] rounded-[14px] p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                  <div>
                    <div className="font-mono-code text-xs font-bold text-[#15803d] tracking-wider uppercase mb-1.5">
                      {t.stages[stepIdx].signer}
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2 text-[#0f2419]">{t.stages[stepIdx].title}</h3>
                    <p className="text-sm sm:text-[15px] text-[#365343] max-w-[640px] leading-relaxed">{t.stages[stepIdx].desc}</p>
                  </div>
                  <div className="flex gap-2.5 flex-none">
                    <button
                      onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                      disabled={stepIdx === 0}
                      className="bg-white border border-[#bdd3c6] text-[#0f2419] hover:border-[#15803d] disabled:opacity-35 rounded-[10px] px-4 py-2.5 text-sm font-medium cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setStepIdx((i) => Math.min(t.stages.length - 1, i + 1))}
                      disabled={stepIdx === t.stages.length - 1}
                      className="bg-[#15803d] text-white hover:bg-[#166534] disabled:opacity-35 rounded-[10px] px-4 py-2.5 text-sm font-medium cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Live Registry Section (High-Contrast Dark Telemetry Band) */}
        <section id="registry" className="py-20 bg-[#0b1f16] text-[#eef6f1] border-y border-[#1e3a2e]">
          <ScrollReveal keepVisibleAfterEnter>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="max-w-[680px] mb-11">
                <div className="font-mono-code text-xs tracking-[0.16em] uppercase text-[#34d399] flex items-center gap-2.5">
                  <span className="w-[22px] h-[1px] bg-[#34d399]" /> {t.registryTag} · <span className="text-[#f5b942]">{t.sampleBadge}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5">{t.registryTitle}</h2>
                <p className="text-[#d4e6dc] text-base leading-relaxed">
                  {t.registryDesc}
                </p>
              </div>
              <LandingRegistry />
            </div>
          </ScrollReveal>
        </section>
        {/* Roles Section (Upgraded Agri-Fintech Role Switcher) */}
        <section id="roles" className="py-20 bg-white border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-11">
                <div className="max-w-[660px]">
                  <div className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#0DA86B] flex items-center gap-2.5">
                    <span className="w-[22px] h-[2px] bg-[#0DA86B]" /> {t.rolesTag}
                  </div>
                  <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5 text-[#09452C]">{t.rolesTitle}</h2>
                  <p className="text-[#365343] text-base leading-relaxed">{t.rolesDesc}</p>
                </div>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0DA86B] hover:text-[#09452C] transition-colors"
                >
                  Compare all stakeholder workflows →
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
                {/* Left Role Selector Tabs */}
                <div className="flex lg:flex-col gap-2.5 overflow-x-auto pb-1">
                  {(Object.keys(t.roles) as Array<keyof typeof t.roles>).map((key) => {
                    const isActive = activeRole === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveRole(key)}
                        className={`text-left rounded-[14px] px-4 py-4 border transition-all duration-200 min-w-[220px] cursor-pointer ${
                          isActive
                            ? "border-[#0DA86B] border-l-4 bg-[#f2fbf6] text-[#09452C] shadow-sm"
                            : "bg-[#f6faf7] border-[#d9e6de] text-[#365343] hover:border-[#0DA86B] hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <b className="block font-display text-[15px] text-[#09452C]">{t.roles[key].title}</b>
                          {isActive && <span className="text-[#0DA86B] text-xs font-bold">●</span>}
                        </div>
                        <span className="text-xs text-[#4b6658] mt-1 block">{t.roles[key].sub}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Animated Role Detail Panel */}
                <div
                  key={activeRole}
                  className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[20px] p-7 sm:p-8 shadow-xs animate-fade-up"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="font-display text-2xl font-bold text-[#09452C]">{t.roles[activeRole].title}</h3>
                    <span
                      className={`font-mono-code text-[11px] font-semibold px-3 py-1 rounded-full border ${
                        activeRole === "farmerLender"
                          ? "bg-[#fef3c7] text-[#92400e] border-[#fcd34d]"
                          : "bg-[#dcfce7] text-[#09452C] border-[#86efac]"
                      }`}
                    >
                      {activeRole === "farmerLender" ? "ZERO WALLET · OFF-CHAIN CONSENT" : "ON-CHAIN ACCREDITED SIGNER"}
                    </span>
                  </div>

                  <p className="text-[15px] text-[#365343] mb-6 max-w-[640px] leading-relaxed">
                    {t.roles[activeRole].desc}
                  </p>

                  <div className="grid gap-3">
                    {t.roles[activeRole].actions.map((act, idx) => (
                      <div
                        key={act.t}
                        className="flex gap-3.5 items-start bg-white border border-[#d9e6de] hover:border-[#0DA86B] rounded-[13px] p-4 shadow-2xs transition-colors"
                      >
                        <span className="flex-none w-7 h-7 rounded-[8px] bg-[#09452C] text-white font-mono-code text-xs grid place-items-center font-bold">
                          {idx + 1}
                        </span>
                        <div>
                          <b className="block text-[15px] mb-1 text-[#09452C]">{act.t}</b>
                          <p className="text-sm text-[#365343] leading-relaxed">{act.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#d9e6de] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono-code text-[#4b6658]">
                      Enforced by Base Sepolia AccessControl
                    </span>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#09452C] hover:bg-[#0DA86B] text-white px-4 py-2 rounded-[9px] transition-colors"
                    >
                      Simulate Role in Console →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Technical Spec Section */}
        <section id="tech" className="py-20 bg-[#f6faf7] border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="max-w-[660px] mb-11">
                <div className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#15803d] flex items-center gap-2.5">
                  <span className="w-[22px] h-[2px] bg-[#15803d]" /> {t.techTag}
                </div>
                <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5 text-[#0f2419]">{t.techTitle}</h2>
                <p className="text-[#365343] text-base leading-relaxed">
                  {t.techDesc}
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-[#d9e6de] rounded-[18px] p-7 shadow-xs">
                  <h3 className="font-display text-[19px] font-bold mb-4 text-[#0f2419]">{t.techParamsTitle}</h3>
                  <div className="flex justify-between gap-4 py-2.5 border-b border-[#e5efe9] text-sm">
                    <span className="text-[#4b6658]">{t.techNetLabel}</span>
                    <b className="font-mono-code text-xs text-[#0f2419]">Base Sepolia Testnet (84532)</b>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5 border-b border-[#e5efe9] text-sm">
                    <span className="text-[#4b6658]">{t.techStdLabel}</span>
                    <b className="font-mono-code text-xs text-[#0f2419]">ERC-1155 (1 token ID = 1 grain lot)</b>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5 border-b border-[#e5efe9] text-sm">
                    <span className="text-[#4b6658]">{t.techRolesLabel}</span>
                    <b className="font-mono-code text-xs text-right text-[#0f2419]">DEFAULT_ADMIN · WAREHOUSE_OPERATOR · AUDITOR</b>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5 text-sm">
                    <span className="text-[#4b6658]">{t.techStatesLabel}</span>
                    <b className="font-mono-code text-xs text-right text-[#0f2419]">MINTED · PLEDGED · REDEEMED · IMPAIRED</b>
                  </div>
                  <div className="flex items-center gap-2.5 bg-[#f6faf7] border border-[#bdd3c6] rounded-[10px] p-3 mt-4">
                    <code className="font-mono-code text-xs font-semibold text-[#15803d] flex-1 break-all">{contractAddress}</code>
                    <button
                      onClick={handleCopy}
                      className="bg-[#dcfce7] border border-[#86efac] text-[#14532d] font-semibold rounded-[7px] px-3 py-1.5 text-xs font-mono-code cursor-pointer hover:bg-[#bbf7d0]"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
                <div className="bg-white border border-[#d9e6de] rounded-[18px] p-7 shadow-xs">
                  <h3 className="font-display text-[19px] font-bold mb-4 text-[#0f2419]">{t.techGuaranteesTitle}</h3>
                  <ul className="grid gap-3 text-sm text-[#365343]">
                    {t.techGuarantees.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-[#15803d] font-mono-code font-bold">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 bg-white">
          <ScrollReveal keepVisibleAfterEnter>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="max-w-[660px] mb-11">
                <div className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#15803d] flex items-center gap-2.5">
                  <span className="w-[22px] h-[2px] bg-[#15803d]" /> {t.faqTag}
                </div>
                <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5 text-[#0f2419]">{t.faqTitle}</h2>
              </div>
              <div className="grid gap-3 max-w-[840px]">
                {t.faqs.map((item, idx) => (
                  <div key={item.q} className="bg-[#f6faf7] border border-[#d9e6de] rounded-[14px] overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left px-5 py-4 font-display text-base font-bold text-[#0f2419] flex justify-between items-center gap-4 cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`text-[#15803d] font-mono-code text-lg font-bold transition-transform ${
                          openFaq === idx ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-5 text-sm sm:text-[15px] text-[#365343] leading-relaxed max-w-[740px]">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="relative z-10 bg-[#0b1f16] border-t border-[#1e3a2e] py-12 text-[#c8ddd2] text-sm">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 font-display font-bold text-base text-[#eef6f1]">
              <AniLogoMark className="w-8 h-8" variant="inverse" />
              <span className="tracking-tight"><span className="text-white">Ani</span><span className="text-[#A7F3D0]">Chain</span></span>
              <span className="font-mono-code text-[11px] font-normal text-[#34d399] bg-[#34d399]/10 border border-[#34d399]/30 px-2 py-0.5 rounded">
                Built by AniChain Labs
              </span>
            </div>
            <p className="text-xs text-[#8fa89b] max-w-md">
              An independent agricultural fintech software R&amp;D initiative building Act No. 2137 &amp; RA 11057 compliant warehouse receipt verification tools.
            </p>
          </div>
          <div className="font-mono-code text-xs text-[#8fa89b] sm:text-right space-y-1">
            <div className="text-[#c8ddd2]">Testnet Prototype · Base Sepolia · Sample Data Only</div>
            <div>© 2026 AniChain Labs. Not a bank or licensed warehouseman.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

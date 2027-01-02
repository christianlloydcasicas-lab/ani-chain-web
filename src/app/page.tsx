"use client";

import React, { useState, useEffect } from "react";
import { createPublicClient, http, fallback } from "viem";
import { baseSepolia } from "viem/chains";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";
import Image from "next/image";
import Link from "next/link";
import LandingRegistry from "@/components/LandingRegistry";
import { PilotPacketModal } from "@/components/PilotPacketModal";
import { AniLogoMark } from "@/components/AniLogoMark";
import { Navbar } from "@/components/Navbar";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LANDING_COPY, Lang } from "@/lib/landingContent";
import MissionAndRoadmap from "@/components/MissionAndRoadmap";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeRole, setActiveRole] = useState<"admin" | "operator" | "farmerLender" | "auditor">("admin");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [packetOpen, setPacketOpen] = useState(false);
  const [liveStats, setLiveStats] = useState({ totalCount: 8, activeKg: 16550, cumulativeKg: 28215 });

  useEffect(() => {
    let active = true;
    const client = createPublicClient({
      chain: baseSepolia,
      transport: fallback([
        http("/api/rpc"),
        http("https://sepolia." + "base.org"),
        http("https://base-sepolia-rpc." + "publicnode.com"),
      ]),
    });

    async function loadLiveHeroStats() {
      try {
        let count = 0;
        let activeSum = 0;
        let totalSum = 0;
        for (let i = 1n; i <= 50n; i++) {
          const r = await client.readContract({
            address: ANI_RECEIPT_CONFIG.address,
            abi: ANI_RECEIPT_CONFIG.abi,
            functionName: "receipts",
            args: [i],
          });
          if (!r || r.receiptId === 0n) break;
          count++;
          const kg = Number(r.netWeightKg);
          totalSum += kg;
          const st = Number(r.status);
          if (!r.isImpaired && st !== 3) {
            activeSum += kg;
          }
        }
        if (active && count > 0) {
          setLiveStats({ totalCount: count, activeKg: activeSum, cumulativeKg: totalSum });
        }
      } catch {}
    }

    loadLiveHeroStats();
    const timer = setInterval(loadLiveHeroStats, 10000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const t = LANDING_COPY[lang];
  const isTl = lang === "tl";
  const contractAddress = "0x6ff69fbB5AC3bDC36aB236c3A6ae75557d95EB74";
  const blockscoutUrl = `https://base-sepolia.blockscout.com/address/${contractAddress}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f6faf7] text-[#09452C]">
      <PilotPacketModal open={packetOpen} onClose={() => setPacketOpen(false)} />

      <div className="relative z-50 bg-[#09452C] border-b border-[#0DA86B]/40 px-4 py-2 text-center font-mono-code text-xs text-[#ecfdf5]">
        <span className="inline-block w-2 h-2 rounded-full bg-[#fbbf24] mr-2 align-middle" />
        {t.demoBanner}
      </div>

      <Navbar lang={lang} setLang={setLang} />

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="relative py-16 lg:py-24 bg-gradient-to-b from-white via-[#f6faf7] to-[#eef6f1] border-b border-[#d9e6de] overflow-hidden">
          <ScrollReveal keepVisibleAfterEnter>
            <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#dcfce7] border border-[#bbf7d0] font-mono-code text-xs font-semibold tracking-[0.08em] uppercase text-[#09452C]">
                  <span className="w-2 h-2 rounded-full bg-[#0DA86B]" />
                  {t.heroTag}
                </div>
                <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.08] my-5 text-[#09452C]">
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
                    {isTl ? "Pilot Packet (PDF)" : "Pilot Packet (PDF)"}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#d9e6de] pt-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <b className="font-display text-[28px] font-bold text-[#09452C]"><AnimatedCounter key={liveStats.totalCount} target={liveStats.totalCount} /></b>
                      <span className="font-mono-code text-[10px] font-semibold px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] border border-[#fcd34d]">
                        {t.sampleBadge}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-[#4b6658]">{isTl ? "Mga on-chain na resibo" : "On-chain receipts"}</span>
                  </div>
                  <div>
                    <b className="block font-display text-[28px] font-bold text-[#09452C]">{liveStats.activeKg.toLocaleString("en-US")} kg</b>
                    <span className="text-xs font-medium text-[#4b6658] leading-snug block">
                      {isTl
                        ? `Aktibong naka-tokenize (${liveStats.cumulativeKg.toLocaleString("en-US")} kg kabuuan)`
                        : `Active tokenized (${liveStats.cumulativeKg.toLocaleString("en-US")} kg cumulative)`}
                    </span>
                  </div>
                  <div>
                    <b className="block font-display text-[28px] font-bold text-[#09452C]">{t.stat3Value}</b>
                    <span className="text-sm font-medium text-[#4b6658]">{t.stat3Label}</span>
                  </div>
                </div>
              </div>

              {/* Editorial Warehouse Photo + Overlaid Telemetry Card */}
              <div className="relative">
                <div className="relative rounded-[20px] overflow-hidden border border-[#bdd3c6] bg-white shadow-xl shadow-[#09452C]/10">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/hero-warehouse.png"
                      alt="Audited yellow corn and palay grain warehouse in Isabela, Philippines"
                      fill
                      priority
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09452C]/80 via-[#09452C]/15 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex flex-wrap justify-between items-center gap-2 font-mono-code text-[11px] font-semibold">
                      <span className="bg-white/95 text-[#09452C] px-3 py-1 rounded-full shadow-xs">
                        CDA-ISABELA-001 · <span className="text-[#b45309]">{t.sampleBadge}</span>
                      </span>
                      <span className="bg-[#09452C]/90 text-[#ecfdf5] border border-[#0DA86B]/50 px-3 py-1 rounded-full">
                        REGION II · CAGAYAN VALLEY
                      </span>
                    </div>
                  </div>

                  <div className="p-6 bg-white">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <AniLogoMark className="w-8 h-8" />
                        <div>
                          <div className="font-mono-code text-[10px] font-bold tracking-wider text-[#0DA86B]">
                            COLLATERAL ASSET PROOF · ERC-1155
                          </div>
                          <div className="font-display text-lg font-bold text-[#09452C]">
                            Yellow Corn · White Corn · Palay Rice
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-code text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#14532d] border border-[#86efac]">
                        ACTIVE
                      </span>
                    </div>
                    <div className="bg-[#f6faf7] border border-[#d9e6de] rounded-[12px] px-4 py-3 flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] live-pulse" />
                      <div>
                        <b className="block text-xs font-display text-[#0f2419]">Sample Receipt #3 · White Corn · 4,150 kg</b>
                        <span className="text-[11px] text-[#4b6658] font-mono-code">Moisture: 14% · Policy: PCIC-R02-2026-003</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Isabela Macro Proof Strip */}
        <section className="py-12 bg-white border-b border-[#d9e6de]">
          <div className="max-w-[1180px] mx-auto px-6">
            <p className="text-center font-mono-code text-xs font-bold uppercase tracking-[0.14em] text-[#15803d]">
              {isTl ? "Dinisenyo para sa “Sentro ng Agrikultura” · Isabela, Cagayan Valley" : "Engineered for the “Sentro ng Agrikultura” · Isabela, Cagayan Valley"}
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-[14px] border border-[#d9e6de] bg-[#f6faf7] p-5">
                <p className="font-display text-3xl font-bold text-[#09452C]">#1</p>
                <p className="mt-1 text-sm font-bold text-[#0f2419]">{isTl ? "Pangunahing Prodyuser ng Mais sa Pilipinas" : "Philippine Corn Producer"}</p>
                <p className="mt-1 text-xs text-[#4b6658]">{isTl ? "Nangunguna sa pambansang produksyon ng dilaw na mais at paggiling." : "Anchors national yellow corn output and post-harvest milling."}</p>
              </div>
              <div className="rounded-[14px] border border-[#d9e6de] bg-[#f6faf7] p-5">
                <p className="font-display text-3xl font-bold text-[#09452C]">224%</p>
                <p className="mt-1 text-sm font-bold text-[#0f2419]">{isTl ? "Kasapatan sa Bigas ng Probinsya" : "Provincial Rice Sufficiency"}</p>
                <p className="mt-1 text-xs text-[#4b6658]">{isTl ? "Nagsusuplay ng sobrang ani ng palay sa buong Hilagang Luzon." : "Supplies staple palay surpluses across Northern Luzon."}</p>
              </div>
              <div className="rounded-[14px] border border-[#d9e6de] bg-[#f6faf7] p-5">
                <p className="font-display text-3xl font-bold text-[#09452C]">₱218.9B</p>
                <p className="mt-1 text-sm font-bold text-[#0f2419]">{isTl ? "Laki ng Ekonomiya ng Probinsya (GDP)" : "Provincial GDP Scale"}</p>
                <p className="mt-1 text-xs text-[#4b6658]">{isTl ? "44.7% ng GRDP ng Rehiyon II na may 190+ lokal na sangay ng bangko." : "44.7% of Region II GRDP with 190+ local bank branches."}</p>
              </div>
              <div className="rounded-[14px] border border-[#d9e6de] bg-[#f6faf7] p-5">
                <p className="font-display text-3xl font-bold text-[#09452C]">100%</p>
                <p className="mt-1 text-sm font-bold text-[#0f2419]">{isTl ? "Eksklusibong Pagkakatala ng Kolateral" : "Collateral Exclusivity"}</p>
                <p className="mt-1 text-xs text-[#4b6658]">{isTl ? "Pinipigilan ng smart contract lien lock ang dobleng pagsasangla." : "Atomic smart contract lien locks prevent double-pledging."}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Value Gap Section */}
        <section id="problem" className="py-20 bg-[#f6faf7] border-b border-[#d9e6de]">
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
                  <div key={card.num} className={`bg-white border border-[#d9e6de] hover:border-[#0DA86B] hover:-translate-y-1 hover:shadow-md rounded-[16px] p-6 transition-all duration-300 shadow-xs animate-fade-up stagger-${idx + 1}`}>




                    <div className="font-mono-code text-xs font-bold text-[#b45309] tracking-widest">{card.num}</div>
                    <h3 className="font-display text-[19px] font-bold mt-3.5 mb-2.5 text-[#0f2419]">{card.title}</h3>
                    <p className="text-sm text-[#365343] leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Interactive 5-Step Flow + Field QR Inspection Photo */}
        <section id="flow" className="py-20 bg-white border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1180px] mx-auto px-6">
              <div className="max-w-[660px] mb-11">
                <div className="font-mono-code text-xs font-bold tracking-[0.16em] uppercase text-[#15803d] flex items-center gap-2.5">
                  <span className="w-[22px] h-[2px] bg-[#15803d]" /> {t.flowTag}
                </div>
                <h2 className="font-display text-3xl sm:text-[42px] font-bold my-3.5 text-[#0f2419]">{t.flowTitle}</h2>
                <p className="text-[#365343] text-base leading-relaxed">{t.flowDesc}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-8 items-start">
                <div className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[20px] p-6 sm:p-8 shadow-sm">
                  <div className="mb-5">
                    <div className="flex justify-between font-mono-code text-[11px] font-semibold text-[#4b6658] mb-2">
                      <span>{isTl ? "USAD NG PROSESO NG PANGANGALAGA" : "CUSTODY LIFECYCLE PROGRESS"}</span>
                      <span className="text-[#0DA86B]">{isTl ? `HAKBANG ${stepIdx + 1} NG ${t.stages.length}` : `STEP ${stepIdx + 1} OF ${t.stages.length}`}</span>
                    </div>
                    <div className="w-full h-2 bg-[#dce8e1] rounded-full overflow-hidden">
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
                          className={`text-left rounded-[12px] p-3.5 border transition-all cursor-pointer ${
                            isCurrent
                              ? "bg-[#15803d] border-[#15803d] text-white shadow-sm"
                              : isDone
                              ? "bg-[#dcfce7]/70 border-[#86efac] text-[#14532d]"
                              : "bg-white border-[#d9e6de] text-[#365343] hover:border-[#15803d]"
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

                  <div className="bg-white border border-[#d9e6de] rounded-[14px] p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                    <div>
                      <div className="font-mono-code text-xs font-bold text-[#15803d] tracking-wider uppercase mb-1.5">
                        {t.stages[stepIdx].signer}
                      </div>
                      <h3 className="font-display text-xl font-bold mb-2 text-[#0f2419]">{t.stages[stepIdx].title}</h3>
                      <p className="text-sm text-[#365343] max-w-[540px] leading-relaxed">{t.stages[stepIdx].desc}</p>
                    </div>
                    <div className="flex gap-2.5 flex-none">
                      <button
                        onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                        disabled={stepIdx === 0}
                        className="bg-[#f6faf7] border border-[#bdd3c6] text-[#0f2419] hover:border-[#15803d] disabled:opacity-35 rounded-[10px] px-4 py-2.5 text-sm font-medium cursor-pointer"
                      >
                        {isTl ? "← Nakaraan" : "← Back"}
                      </button>
                      <button
                        onClick={() => setStepIdx((i) => Math.min(t.stages.length - 1, i + 1))}
                        disabled={stepIdx === t.stages.length - 1}
                        className="bg-[#15803d] text-white hover:bg-[#166534] disabled:opacity-35 rounded-[10px] px-4 py-2.5 text-sm font-medium cursor-pointer"
                      >
                        {isTl ? "Susunod →" : "Next →"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Field QR Inspection Documentary Photo */}
                <div className="overflow-hidden rounded-[20px] border border-[#bdd3c6] bg-[#f6faf7] shadow-sm">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/workflow-inspection.png"
                      alt="Warehouse inspector scanning QR tag and testing grain moisture"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#15803d]">
                      {isTl ? "Tulay Mula Pisikal Patungong Digital" : "Physical-to-Digital Oracle Bridge"}
                    </span>
                    <h3 className="font-display text-lg font-bold mt-1 text-[#09452C]">
                      {isTl ? "Paglalagay ng QR Tag sa mga Sako" : "Field QR Sack Tagging"}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#365343]">
                      {isTl ? "Ini-scan ng mga opisyal at bangko ang QR tag sa mga sako upang beripikahin ang netong timbang, antas ng halumigmig, at aktibong sangla." : "Officers and lenders scan weatherproof QR tags on stored grain sacks to verify net weight, moisture grade, and active rural bank liens."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Live Base Sepolia Receipt Registry */}
        <section id="registry" className="py-20 bg-[#0b1f16] text-[#eef6f1] border-b border-[#1e3a2e]">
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

        {/* Interactive Role Switcher */}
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
                <Link href="/solutions" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0DA86B] hover:text-[#09452C]">
                  {isTl ? "Ikumpara ang daloy ng bawat kalahok →" : "Compare stakeholder workflows →"}
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
                <div className="flex lg:flex-col gap-2.5 overflow-x-auto pb-1">
                  {(Object.keys(t.roles) as Array<keyof typeof t.roles>).map((key) => {
                    const isActive = activeRole === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveRole(key)}
                        className={`text-left rounded-[14px] px-4 py-4 border transition-all min-w-[220px] cursor-pointer ${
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

                <div key={activeRole} className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[20px] p-7 sm:p-8 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="font-display text-2xl font-bold text-[#09452C]">{t.roles[activeRole].title}</h3>
                    <span className="font-mono-code text-[11px] font-semibold px-3 py-1 rounded-full bg-[#dcfce7] text-[#09452C] border border-[#86efac]">
                      {activeRole === "farmerLender" ? (isTl ? "HINDI KAILANGAN NG WALLET" : "ZERO WALLET REQUIRED") : (isTl ? "AKREDITADONG ON-CHAIN SIGNER" : "ACCREDITED ON-CHAIN SIGNER")}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#365343] mb-6 leading-relaxed">{t.roles[activeRole].desc}</p>
                  <div className="grid gap-3">
                    {t.roles[activeRole].actions.map((act, idx) => (
                      <div key={act.t} className="flex gap-3.5 items-start bg-white border border-[#d9e6de] rounded-[13px] p-4">
                        <span className="flex-none w-7 h-7 rounded-[8px] bg-[#09452C] text-white font-mono-code text-xs grid place-items-center font-bold">
                          {idx + 1}
                        </span>
                        <div>
                          <b className="block text-[15px] mb-1 text-[#09452C]">{act.t}</b>
                          <p className="text-sm text-[#365343]">{act.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#d9e6de] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono-code text-[#4b6658]">Base Sepolia AccessControl</span>
                    <Link href="/dashboard" className="text-xs font-semibold bg-[#09452C] hover:bg-[#0DA86B] text-white px-4 py-2 rounded-[9px]">
                      {isTl ? "Subukan ang Papel sa Console →" : "Simulate Role in Console →"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* RWA Architecture & Formal Verification */}
        <section id="security" className="py-20 bg-[#f6faf7] border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1180px] mx-auto px-6 space-y-12">
              <div className="rounded-[24px] bg-[#09452C] p-8 sm:p-10 text-white">
                <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#E9C46A]">
                  {isTl ? "Arkitekturang RWA na Nakabatay sa Ani" : "Commodity-Backed RWA Architecture"}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold mt-2">
                  {isTl ? "Binuo para sa Kontroladong Pautang sa Agrikultura" : "Built for Regulated Agricultural Credit"}
                </h2>
                <div className="mt-8 grid gap-5 md:grid-cols-3 text-sm">
                  <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                    <b className="text-[#E9C46A] block mb-1.5">{isTl ? "1:1 na Suporta ng Pisikal na Butil" : "1:1 Physical Grain Backing"}</b>
                    <p className="text-white/80">{isTl ? "Bawat ERC-1155 token ay katumbas ng natimbang at nasuring bulto ng ani sa akreditadong bodega sa Isabela." : "Each ERC-1155 token tracks a weighed, moisture-tested lot stored in an accredited Isabela warehouse."}</p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                    <b className="text-[#E9C46A] block mb-1.5">{isTl ? "Pagbabayad sa Piso (PHP) at Stablecoin" : "PHP & Stablecoin Settlement"}</b>
                    <p className="text-white/80">{isTl ? "Walang haka-hakang token; ang mga pautang ay direktang binabayaran sa Piso o kontroladong stablecoin." : "Zero speculative native token dependency; loans settle directly in Philippine Pesos or regulated stablecoins."}</p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                    <b className="text-[#E9C46A] block mb-1.5">{isTl ? "Alinsunod sa Act No. 2137 at PCIC" : "Act No. 2137 & PCIC Aligned"}</b>
                    <p className="text-white/80">{isTl ? "Pinatitibay ang papel na quedan gamit ang cryptographic lien lock at abiso sa pinsala ng kalamidad." : "Complements paper quedans with cryptographic lien exclusivity and calamity impairment flags."}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#d9e6de] rounded-[18px] p-7 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <h3 className="font-display text-xl font-bold text-[#09452C]">{isTl ? "4-Antas na Beripikasyon ng Smart Contract" : "4-Layer Smart Contract Verification"}</h3>
                  <div className="flex items-center gap-2">
                    <code className="font-mono-code text-xs bg-[#f6faf7] border border-[#bdd3c6] px-2.5 py-1 rounded text-[#15803d]">
                      {contractAddress.slice(0, 10)}...{contractAddress.slice(-6)}
                    </code>
                    <button onClick={handleCopy} className="bg-[#dcfce7] text-[#14532d] font-mono-code text-xs font-semibold px-3 py-1 rounded cursor-pointer">
                      {copied ? "Copied!" : "Copy"}
                    </button>
                    <a href={blockscoutUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#0DA86B] underline">
                      Blockscout ↗
                    </a>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-[#f6faf7] border border-[#d9e6de]">
                    <b className="block text-[#09452C] mb-1">Slither Static Analysis</b>
                    <span className="text-[#365343]">{isTl ? "0 High / 0 Medium na natuklasang kahinaan" : "0 High / 0 Medium findings across AST"}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#f6faf7] border border-[#d9e6de]">
                    <b className="block text-[#09452C] mb-1">Halmos Symbolic Proofs</b>
                    <span className="text-[#365343]">{isTl ? "Napatunayang imposible sa matematika ang dobleng pagsasangla" : "Double-pledging proven mathematically impossible"}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#f6faf7] border border-[#d9e6de]">
                    <b className="block text-[#09452C] mb-1">Foundry Fuzzing</b>
                    <span className="text-[#365343]">{isTl ? "256+ random na pagsusuri sa buong proseso ng resibo" : "256+ randomized lifecycle sequence runs"}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#f6faf7] border border-[#d9e6de]">
                    <b className="block text-[#09452C] mb-1">Base Sepolia Verified</b>
                    <span className="text-[#365343]">{isTl ? "Bukas at beripikadong source code sa Blockscout" : "Live public source code on Blockscout"}</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Legal Status & FAQ */}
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
                      <span className={`text-[#15803d] font-mono-code text-lg font-bold transition-transform ${openFaq === idx ? "rotate-45" : ""}`}>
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
        <section id="mission-roadmap" className="max-w-[1180px] mx-auto px-6 pb-16">
          <ScrollReveal>
            <MissionAndRoadmap />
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

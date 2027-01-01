"use client";

import React, { useState } from "react";
import { Lang } from "@/lib/landingContent";
import { ABOUT_TL } from "@/lib/aboutContent";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { AniLogoMark } from "@/components/AniLogoMark";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("en");
  const isTl = lang === "tl";
  return (
    <div className="min-h-screen bg-[#f6faf7] text-[#09452C]">
      <Navbar lang={lang} setLang={setLang} />

      <main>
        {/* Hero Banner */}
        <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-[#eef6f1] border-b border-[#d9e6de]">
          <div className="max-w-[1040px] mx-auto px-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dcfce7] border border-[#bbf7d0] font-mono-code text-xs font-semibold uppercase text-[#09452C]">
              {isTl ? ABOUT_TL.badge : "About AniChain Labs · Verified harvests, unlocked capital."}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight text-[#09452C]">
              {isTl ? ABOUT_TL.heroLead : "Unlocking Rural Agricultural Credit Through "}
              <span className="text-[#0DA86B]">{isTl ? ABOUT_TL.heroEm : 'Verifiable Warehouse Receipts'}</span>.
            </h1>
            <p className="text-lg text-[#365343] max-w-[720px] leading-relaxed">
              {isTl ? ABOUT_TL.heroDesc : 'AniChain is an independent Philippine agricultural fintech software R&D initiative building cryptographic collateral verification tools for farmer cooperatives, rural banks, and crop insurers.'}
            </p>
          </div>
        </section>

        {/* Company & Mission */}
        <section id="company" className="py-16 bg-white border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                  {isTl ? ABOUT_TL.missionTag : 'Our Mission'}
                </div>
                <h2 className="font-display text-3xl font-bold mb-4">
                  {isTl ? ABOUT_TL.missionTitle : "Ending Double-Pledging Without Disrupting Warehouse Operations"}
                </h2>
                {isTl ? (
                  <>
                    <p className="text-[#365343] leading-relaxed mb-4">{ABOUT_TL.missionP1}</p>
                    <p className="text-[#365343] leading-relaxed">{ABOUT_TL.missionP2}</p>
                  </>
                ) : (
                  <>
                    <p className="text-[#365343] leading-relaxed mb-4">
                  Across Cagayan Valley, Central Luzon, and Visayas, smallholder grain farmers store harvested palay and corn in cooperative warehouses—yet rural banks often hesitate to lend against paper <em>quedans</em> due to verification delays and collateral fraud risks.
                </p>
                <p className="text-[#365343] leading-relaxed">
                  AniChain mirrors physical warehouse receipts as non-duplicable digital records on Base, giving bank credit officers instant proof of grain weight, moisture grade, and lien status without forcing farmers to manage crypto wallets.
                </p>
              
                  </>
                )}
              </div>
              <div className="bg-[#f6faf7] border border-[#bdd3c6] rounded-[18px] p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <AniLogoMark className="w-10 h-10" />
                  <div>
                    <div className="font-display font-bold text-lg">AniChain Labs</div>
                    <div className="font-mono-code text-xs text-[#4b6658]">{isTl ? ABOUT_TL.labSub : "Agri-Fintech Infrastructure R&D"}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#d9e6de]">
                  <div>
                    <div className="font-display text-2xl font-bold text-[#0DA86B]">Zero</div>
                    <div className="text-xs text-[#4b6658]">{isTl ? ABOUT_TL.metric1Label : "Custody of farmer funds or grain"}</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-[#0DA86B]">100%</div>
                    <div className="text-xs text-[#4b6658]">{isTl ? ABOUT_TL.metric2Label : "On-chain audit trail per lot"}</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Legal & Regulatory Alignment */}
        {isTl ? (<section id="legal" className="py-16 bg-[#f6faf7] border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6">
              <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">{ABOUT_TL.legalTag}</div>
              <h2 className="font-display text-3xl font-bold mb-8">{ABOUT_TL.legalTitle}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ABOUT_TL.laws.map((item) => (
                  <div key={item.code} className="bg-white border border-[#d9e6de] rounded-[16px] p-6">
                    <div className="font-mono-code text-xs font-bold text-[#0DA86B] mb-2">{item.code}</div>
                    <h3 className="font-display text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-[#365343] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
        ) : (<section id="legal" className="py-16 bg-[#f6faf7] border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6">
              <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                Legal &amp; Compliance Framework
              </div>
              <h2 className="font-display text-3xl font-bold mb-8">
                Designed Around Philippine Commercial &amp; Agricultural Law
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-[#d9e6de] rounded-[16px] p-6">
                  <div className="font-mono-code text-xs font-bold text-[#b45309] mb-2">ACT NO. 2137</div>
                  <h3 className="font-display text-lg font-bold mb-2">Warehouse Receipts Law</h3>
                  <p className="text-sm text-[#365343] leading-relaxed">
                    Digital tokens mirror physical <em>quedans</em> issued by licensed warehousemen—capturing commodity grade, net weight, storage location, and custodian signature.
                  </p>
                </div>
                <div className="bg-white border border-[#d9e6de] rounded-[16px] p-6">
                  <div className="font-mono-code text-xs font-bold text-[#0DA86B] mb-2">RA 11057</div>
                  <h3 className="font-display text-lg font-bold mb-2">Personal Property Security Act</h3>
                  <p className="text-sm text-[#365343] leading-relaxed">
                    Supports electronic movable-collateral perfection and clear priority notice when a grain lot is locked (`PLEDGED`) to a rural bank lender.
                  </p>
                </div>
                <div className="bg-white border border-[#d9e6de] rounded-[16px] p-6">
                  <div className="font-mono-code text-xs font-bold text-[#09452C] mb-2">PCIC &amp; BSP</div>
                  <h3 className="font-display text-lg font-bold mb-2">Insurance &amp; Non-Custodial Scope</h3>
                  <p className="text-sm text-[#365343] leading-relaxed">
                    Links each lot to its PCIC policy ID for typhoon/flood claim verification while keeping all peso loan disbursements strictly within regulated partner banks.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        )}
        {isTl ? (<section id="pilot" className="py-16 bg-white border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6">
              <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">{ABOUT_TL.pilotTag}</div>
              <h2 className="font-display text-3xl font-bold mb-4">{ABOUT_TL.pilotTitle}</h2>
              <p className="text-[#365343] max-w-[700px] mb-8 leading-relaxed">{ABOUT_TL.pilotDesc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ABOUT_TL.phases.map((item) => (
                  <div key={item.time} className="bg-[#f6faf7] border border-[#d9e6de] rounded-[16px] p-6">
                    <div className="font-mono-code text-xs font-bold text-[#0DA86B] mb-1">{item.time}</div>
                    <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-[#365343]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
        ) : (<section id="pilot" className="py-16 bg-white border-b border-[#d9e6de]">
          <ScrollReveal>
            <div className="max-w-[1040px] mx-auto px-6">
              <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#0DA86B] mb-2">
                {isTl ? ABOUT_TL.pilotTag : '2-Month Shadow Pilot'}
              </div>
              <h2 className="font-display text-3xl font-bold mb-4">
                Zero-Disruption Rollout Alongside Existing Paper Ledgers
              </h2>
              <p className="text-[#365343] max-w-[700px] mb-8 leading-relaxed">
                During our 60-day pilot, partner cooperatives continue issuing their standard paper warehouse receipts while mirroring eligible palay and corn lots on AniChain for rural bank verification.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-[#f6faf7] border border-[#d9e6de] rounded-[16px] p-6">
                  <div className="font-mono-code text-xs font-bold text-[#0DA86B] mb-1">WEEKS 1–2</div>
                  <h3 className="font-display font-bold text-lg mb-2">Warehouse Onboarding</h3>
                  <p className="text-sm text-[#365343]">Configure cooperative warehouse roles, print QR sack tags, and train encoders on mobile weigh-in logging.</p>
                </div>
                <div className="bg-[#f6faf7] border border-[#d9e6de] rounded-[16px] p-6">
                  <div className="font-mono-code text-xs font-bold text-[#0DA86B] mb-1">WEEKS 3–6</div>
                  <h3 className="font-display font-bold text-lg mb-2">Parallel Quedan Verification</h3>
                  <p className="text-sm text-[#365343]">Rural bank loan officers verify collateral status via `/verify` QR scans before releasing working-capital loans.</p>
                </div>
                <div className="bg-[#f6faf7] border border-[#d9e6de] rounded-[16px] p-6">
                  <div className="font-mono-code text-xs font-bold text-[#0DA86B] mb-1">WEEKS 7–8</div>
                  <h3 className="font-display font-bold text-lg mb-2">Audit &amp; Credit Review</h3>
                  <p className="text-sm text-[#365343]">Evaluate loan turnaround speed, zero double-pledge accuracy, and PCIC audit readiness for commercial scaling.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        )}
        <section id="contact" className="py-16 bg-[#f6faf7]">
          <div className="max-w-[1040px] mx-auto px-6">
            <div className="bg-[#09452C] text-white rounded-[22px] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-lg">
              <div className="max-w-[580px]">
                <div className="font-mono-code text-xs uppercase tracking-widest text-[#A7F3D0] mb-2">
                  {isTl ? ABOUT_TL.ctaTag : "Partner With AniChain Labs"}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                  {isTl ? ABOUT_TL.ctaTitle : "Ready to Test Digital Quedan Verification?"}
                </h2>
                <p className="text-sm sm:text-base text-[#d4e6dc] leading-relaxed">
                  {isTl ? ABOUT_TL.ctaDesc : "Explore our live Base Sepolia sandbox registry or open the operator console to walk through minting, pledging, and redeeming a sample grain lot."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-none">
                <Link
                  href="/dashboard"
                  className="px-5 py-3.5 rounded-[11px] bg-[#0DA86B] hover:bg-[#10b981] text-white font-semibold text-sm transition-colors"
                >
                  {isTl ? ABOUT_TL.ctaBtn : "Open Console →"}
                </Link>
                <Link
                  href="/#registry"
                  className="px-5 py-3.5 rounded-[11px] bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors"
                >
                  {isTl ? ABOUT_TL.ctaSecondary : 'View Sample Lots'}
                </Link>
              </div>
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
            {isTl ? ABOUT_TL.footerText : "© 2026 AniChain Labs · Built for Philippine Agri-Finance"}
          </div>
        </div>
      </footer>
    </div>
  );
}

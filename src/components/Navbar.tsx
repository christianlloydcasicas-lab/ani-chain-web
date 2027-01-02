"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AniLogoMark } from "@/components/AniLogoMark";
import { Lang } from "@/lib/landingContent";

interface NavbarProps {
  lang?: Lang;
  setLang?: (l: Lang) => void;
}

export function Navbar({ lang, setLang }: NavbarProps) {
  const isTl = lang === "tl";
  const [openMenu, setOpenMenu] = useState<"about" | "for" | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setOpenMenu(null)}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#d9e6de] shadow-xs"
    >
      <div className="max-w-[1180px] mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <AniLogoMark className="h-12 w-44" mode="wordmark" />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#365343]">
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("about")}
            onClick={() => setOpenMenu(openMenu === "about" ? null : "about")}
            className={`inline-flex items-center gap-1.5 py-2 cursor-pointer transition-colors ${
              openMenu === "about" ? "text-[#0DA86B] font-semibold" : "hover:text-[#0DA86B]"
            }`}
          >
            <span>{isTl ? "Tungkol sa Amin" : "About Us"}</span>
            <span className={`text-xs transition-transform duration-200 ${openMenu === "about" ? "rotate-180" : ""}`}>▾</span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("for")}
            onClick={() => setOpenMenu(openMenu === "for" ? null : "for")}
            className={`inline-flex items-center gap-1.5 py-2 cursor-pointer transition-colors ${
              openMenu === "for" ? "text-[#0DA86B] font-semibold" : "hover:text-[#0DA86B]"
            }`}
          >
            <span>{isTl ? "Para Kanino" : "AniChain For"}</span>
            <span className={`text-xs transition-transform duration-200 ${openMenu === "for" ? "rotate-180" : ""}`}>▾</span>
          </button>

          <Link href="/#flow" className="hover:text-[#0DA86B] transition-colors">{isTl ? "5-Hakbang na Proseso" : "5-Step Flow"}</Link>
          <Link href="/#registry" className="hover:text-[#0DA86B] transition-colors">{isTl ? "Live na Rehistro" : "Live Registry"}</Link>
          <Link href="/verify" className="hover:text-[#0DA86B] transition-colors">{isTl ? "I-verify ang Quedan" : "Verify Quedan"}</Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {lang && setLang && (
            <div className="inline-flex rounded-[9px] border border-[#bdd3c6] bg-[#f1f7f3] p-0.5 font-mono-code text-xs">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-[7px] cursor-pointer transition-colors ${
                  lang === "en" ? "bg-[#0DA86B] text-white font-bold shadow-xs" : "text-[#365343] hover:text-[#09452C]"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("tl")}
                className={`px-2.5 py-1 rounded-[7px] cursor-pointer transition-colors ${
                  lang === "tl" ? "bg-[#0DA86B] text-white font-bold shadow-xs" : "text-[#365343] hover:text-[#09452C]"
                }`}
              >
                TL
              </button>
            </div>
          )}
          <a
            href="/AniChain_Protocol_Litepaper_v1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="AniChain_Protocol_Litepaper_v1.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#bdd3c6] bg-[#f1f7f3] hover:bg-[#e2f0e8] hover:border-[#0DA86B] text-[#09452C] font-semibold text-[13px] px-3.5 py-2.5 rounded-[10px] transition-all"
          >
            {isTl ? "Litepaper" : "Litepaper"} ↓
          </a>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 bg-[#09452C] hover:bg-[#0DA86B] text-white font-semibold text-[13.5px] px-4 py-2.5 rounded-[10px] shadow-sm transition-all"
          >
            Console →
          </Link>
          <button
            onClick={() => setMobileNav(!mobileNav)}
            aria-label="Menu"
            className="md:hidden border border-[#bdd3c6] text-[#09452C] w-9 h-9 rounded-[9px] text-base"
          >
            ☰
          </button>
        </div>
      </div>

      {openMenu === "about" && (
        <div className="hidden md:block absolute left-0 right-0 bg-white border-b border-[#d9e6de] shadow-xl animate-fade-up">
          <div className="max-w-[920px] mx-auto px-6 py-8 grid grid-cols-2 divide-x divide-[#e5efe9]">
            <div className="pr-8 space-y-5">
              <Link href="/about" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Kompanya" : "Company"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Kilalanin ang AniChain Labs at ang aming misyon sa Pilipinas" : "Learn more about AniChain Labs & our Philippine mission"}</p>
              </Link>
              <Link href="/about#legal" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Batas at Pagsunod" : "Legal & Compliance"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Pagsunod sa Act No. 2137, RA 11057 at PCIC" : "Act No. 2137, RA 11057 & PCIC alignment"}</p>
              </Link>
            </div>
            <div className="pl-8 space-y-5">
              <Link href="/about#pilot" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Programang Shadow Pilot" : "Shadow Pilot Program"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "2-buwang pagpapatupad para sa mga kooperatiba at rural bank" : "2-month rollout for cooperatives & rural banks"}</p>
              </Link>
              <Link href="/about#contact" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Makipagtulungan sa Amin" : "Partner With Us"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Magpa-iskedyul ng demo para sa inyong lending desk" : "Request a walkthrough for your lending desk"}</p>
              </Link>
              <a
                href="/AniChain_Protocol_Litepaper_v1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="AniChain_Protocol_Litepaper_v1.pdf"
                onClick={() => setOpenMenu(null)}
                className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]"
              >
                <div className="flex items-center gap-2 font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">
                  <span>{isTl ? "Protocol Litepaper v1.0" : "Protocol Litepaper v1.0"}</span>
                  <span className="rounded-md bg-[#e6f6ef] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[#09452C]">PDF</span>
                </div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Basahin ang arkitektura, batas, at 2026–2028 roadmap" : "Technical architecture, statutory alignment & 2026–2028 roadmap"}</p>
              </a>
            </div>
          </div>
        </div>
      )}

      {openMenu === "for" && (
        <div className="hidden md:block absolute left-0 right-0 bg-white border-b border-[#d9e6de] shadow-xl animate-fade-up">
          <div className="max-w-[920px] mx-auto px-6 py-8 grid grid-cols-2 divide-x divide-[#e5efe9]">
            <div className="pr-8 space-y-5">
              <Link href="/solutions#coops" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Mga Kooperatiba at Magsasaka" : "Cooperatives & Farmers"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Talaan ng timbang, moisture tracking, at QR sack tags" : "Weigh-in logs, moisture tracking & printable QR sack tags"}</p>
              </Link>
              <Link href="/solutions#banks" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Mga Rural Bank at Nagpapautang" : "Rural Banks & Lenders"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Beripikasyon nang walang wallet at pag-iwas sa double-pledge" : "Zero-wallet lien checks & double-pledge prevention"}</p>
              </Link>
            </div>
            <div className="pl-8 space-y-5">
              <Link href="/solutions#auditors" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "PCIC at mga Field Auditor" : "PCIC & Field Auditors"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Hindi nababagong imbentaryo bago ang sakuna at impairment logs" : "Immutable pre-calamity inventory & impairment logs"}</p>
              </Link>
              <Link href="/solutions#operators" onClick={() => setOpenMenu(null)} className="block group rounded-xl p-3 -m-3 hover:bg-[#f6faf7]">
                <div className="font-display text-lg font-bold text-[#09452C] group-hover:text-[#0DA86B]">{isTl ? "Mga Tagapamahala ng Bodega" : "Warehouse Operators"}</div>
                <p className="text-sm text-[#4b6658] mt-0.5">{isTl ? "Pag-aayos ng timbang matapos patuyuin at paglabas ng ani" : "Post-drying weight adjustments & custody release"}</p>
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileNav && (
        <div className="md:hidden bg-white border-b border-[#d9e6de] px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#365343]">
          <Link href="/about" onClick={() => setMobileNav(false)} className="font-bold text-[#09452C]">{isTl ? "Tungkol sa Amin" : "About Us"}</Link>
          <Link href="/solutions" onClick={() => setMobileNav(false)} className="font-bold text-[#09452C]">{isTl ? "Para Kanino" : "AniChain For"}</Link>
          <Link href="/#flow" onClick={() => setMobileNav(false)}>{isTl ? "5-Hakbang na Proseso" : "5-Step Flow"}</Link>
          <Link href="/#registry" onClick={() => setMobileNav(false)}>{isTl ? "Live na Rehistro" : "Live Registry"}</Link>
          <Link href="/verify" onClick={() => setMobileNav(false)}>{isTl ? "I-verify ang Quedan" : "Verify Quedan"}</Link>
          <a href="/AniChain_Protocol_Litepaper_v1.pdf" target="_blank" rel="noopener noreferrer" download="AniChain_Protocol_Litepaper_v1.pdf" onClick={() => setMobileNav(false)} className="pt-1 border-t border-[#e5efe9] font-semibold text-[#09452C] flex items-center justify-between">
            <span>{isTl ? "I-download ang Litepaper (PDF)" : "Download Protocol Litepaper (PDF)"}</span>
            <span>↓</span>
          </a>
        </div>
      )}
    </header>
  );
}

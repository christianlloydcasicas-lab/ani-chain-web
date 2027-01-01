"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Lang } from "@/lib/landingContent";
import { createPublicClient, http, fallback } from "viem";
import { baseSepolia } from "viem/chains";
import { ANI_RECEIPT_CONFIG } from "../../contracts/aniReceiptConfig";
import { getQuedanMeta } from "../../lib/quedanMeta";

const COMMODITIES_EN = ["Yellow Corn", "White Corn", "Palay Rice"];
const COMMODITIES_TL = ["Dilaw na Mais", "Puting Mais", "Palay"];
const STATUSES_EN = ["MINTED", "PLEDGED AS COLLATERAL", "SETTLED", "REDEEMED", "IMPAIRED"];
const STATUSES_TL = ["NA-MINT NA", "NAKASANGALANG KOLATERAL", "BAYAD NA ANG UTANG", "NATUBOS NA", "NASIRA NG KALAMIDAD"];

interface OnChainReceipt {
  receiptId: bigint;
  commodity: number;
  netWeightKg: bigint;
  moisturePercentage: bigint;
  storageLocation: string;
  coopId: string;
  pcicPolicyId: string;
  paperQuedanNo: string;
  priorWarehouseLienPhp: bigint;
  status: number;
  isImpaired?: boolean;
}

const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: fallback([
    http(typeof window !== "undefined" ? "/api/rpc" : "https://sepolia.base.org"),
    http("https://sepolia.base.org"),
    http("https://base-sepolia-rpc.publicnode.com"),
  ]),
});

function VerifyContent() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id") || "1";
  const quedanParam = searchParams.get("quedan");
  const lienParam = searchParams.get("lien");

  const [data, setData] = useState<OnChainReceipt | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<Lang>("en");
  const isTl = lang === "tl";

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);

    async function load() {
      try {
        const res = await publicClient.readContract({
          address: ANI_RECEIPT_CONFIG.address,
          abi: ANI_RECEIPT_CONFIG.abi,
          functionName: "receipts",
          args: [BigInt(idParam)],
        });
        if (active) setData(res as unknown as OnChainReceipt);
      } catch (e: unknown) {
        if (active) {
          setErrorMsg(e instanceof Error ? e.message : "Failed to query Base Sepolia RPC");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [idParam]);

  const meta = getQuedanMeta(idParam, data ? data.pcicPolicyId : undefined);
  const resolvedQuedan = data?.paperQuedanNo || quedanParam || meta.paperQuedanNo;
  const resolvedLien =
    data && data.paperQuedanNo
      ? Number(data.priorWarehouseLienPhp).toLocaleString("en-PH")
      : lienParam || meta.warehouseLienPhp;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-1 p-5 flex items-center justify-center">
        <div className="w-full flex justify-center animate-fade-up">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5 shadow-xl">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {isTl ? "Ani Chain • Beripikadong On-Chain Receipt" : "Ani Chain • Verified On-Chain Receipt"}
              </span>
              <h1 className="text-2xl font-bold mt-1">{isTl ? `Resibo ng Bodega #${idParam}` : `Warehouse Receipt #${idParam}`}</h1>
              <p className="text-xs text-slate-400 mt-1">{isTl ? "Base Sepolia Network • Live na Pagbasa" : "Base Sepolia Network • Live Read"}</p>
            </div>

            {loading ? (
              <p className="text-sm text-slate-400">{isTl ? "Bine-verify ang resibo sa Base Sepolia..." : "Verifying receipt on Base Sepolia..."}</p>
            ) : errorMsg ? (
              <div className="space-y-2">
                <p className="text-sm text-amber-400 font-medium">{isTl ? "Nag-timeout ang Network RPC" : "Network RPC Timeout"}</p>
                <p className="text-xs text-slate-400 break-words">{errorMsg}</p>
              </div>
            ) : !data || data.receiptId === BigInt(0) ? (
              <p className="text-sm text-rose-400">{isTl ? `Walang nakatalang Resibo #${idParam} sa blockchain.` : `Receipt #${idParam} does not exist on-chain.`}</p>
            ) : (
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Kasalukuyang Katayuan" : "Current Status"}</span>
                  <span className={`font-bold ${data.isImpaired ? "text-rose-400" : "text-emerald-400"}`}>{(isTl ? STATUSES_TL : STATUSES_EN)[data.isImpaired ? 4 : Number(data.status)]}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Papel na Quedan (Act 2137)" : "Paper Quedan (Act 2137)"}</span>
                  <span className="font-mono text-xs font-semibold text-amber-300">{resolvedQuedan}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Naunang Singil sa Bodega" : "Prior Whse Lien"}</span>
                  <span className="font-mono text-xs font-semibold text-amber-300">₱{resolvedLien}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Uri ng Ani" : "Commodity"}</span>
                  <span className="font-medium">{(isTl ? COMMODITIES_TL : COMMODITIES_EN)[Number(data.commodity)]}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Netong Timbang" : "Net Weight"}</span>
                  <span className="font-medium">{data.netWeightKg.toString()} kg</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Antas ng Halumigmig" : "Moisture Content"}</span>
                  <span className="font-medium">{data.moisturePercentage.toString()}%</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Kooperatiba" : "Cooperative"}</span>
                  <span className="font-medium">{data.coopId}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Bodega" : "Warehouse"}</span>
                  <span className="font-medium text-right">{data.storageLocation}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800/70">
                  <span className="text-slate-400">{isTl ? "Polisa ng PCIC" : "PCIC Policy"}</span>
                  <span className="font-mono text-xs">{data.pcicPolicyId}</span>
                </div>
                <div className="pt-2">
                  <a
                    href={`https://base-sepolia.blockscout.com/token/${ANI_RECEIPT_CONFIG.address}/instance/${idParam}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full text-center py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg text-xs"
                  >
                    {isTl ? `Tingnan ang Kasaysayan ng ERC-1155 Token #${idParam} sa Blockscout ↗` : `View ERC-1155 Token #${idParam} History on Blockscout ↗`}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading...</div>}>
      <VerifyContent />
    </Suspense>
  );
}

import { NextResponse } from "next/server";
import { createPublicClient, http, fallback } from "viem";
import { baseSepolia } from "viem/chains";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";

const COMMODITIES = ["Yellow Corn", "White Corn", "Palay Rice"];
const STATUSES = ["MINTED", "PLEDGED", "SETTLED", "REDEEMED", "IMPAIRED"];
const SITE_URL = "https://ani-chain-web." + "vercel.app";

const client = createPublicClient({
  chain: baseSepolia,
  transport: fallback([
    http("https://sepolia." + "base.org"),
    http("https://base-sepolia-rpc." + "publicnode.com"),
  ]),
});

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const tokenId = BigInt(id || "0");

  try {
    const r = await client.readContract({
      address: ANI_RECEIPT_CONFIG.address,
      abi: ANI_RECEIPT_CONFIG.abi,
      functionName: "receipts",
      args: [tokenId],
    }) as any;

    const commodity = COMMODITIES[Number(r.commodity ?? r[0] ?? 0)] ?? "Grain";
    const weight = Number(r.netWeightKg ?? r[1] ?? 0);
    const moisture = Number(r.moisturePercentage ?? r[2] ?? 0);
    const location = String(r.storageLocation ?? r[3] ?? "");
    const coopId = String(r.coopId ?? r[4] ?? "");
    const pcicPolicy = String(r.pcicPolicyId ?? r[5] ?? "");
    const paperQuedan = String(r.paperQuedanNo ?? r[6] ?? "");
    const priorLien = Number(r.priorWarehouseLienPhp ?? r[7] ?? 0);
    const isImpaired = Boolean(r.isImpaired ?? r[9] ?? false);
    const status = isImpaired ? "IMPAIRED" : (STATUSES[Number(r.status ?? r[8] ?? 0)] ?? "UNKNOWN");

    return NextResponse.json({
      name: `AniChain Quedan #${id} — ${commodity} (${weight.toLocaleString()} kg)`,
      description: `Act No. 2137 Digital Warehouse Receipt issued to ${coopId} at ${location}. PCIC Policy: ${pcicPolicy}.`,
      external_url: `${SITE_URL}/verify?id=${id}`,
      image: `${SITE_URL}/icon.svg`,
      attributes: [
        { trait_type: "Commodity", value: commodity },
        { trait_type: "Net Dry Weight (kg)", value: weight },
        { trait_type: "Moisture (%)", value: moisture },
        { trait_type: "CDA Cooperative", value: coopId },
        { trait_type: "Warehouse Location", value: location },
        { trait_type: "PCIC Policy ID", value: pcicPolicy },
        { trait_type: "Paper Quedan No. (Act 2137)", value: paperQuedan },
        { trait_type: "Prior Warehouse Lien (PHP)", value: priorLien },
        { trait_type: "Lifecycle Status", value: status },
      ],
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Receipt not found", detail: err?.message },
      { status: 404 }
    );
  }
}

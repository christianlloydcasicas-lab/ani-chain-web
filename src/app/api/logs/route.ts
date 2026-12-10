import { NextResponse } from "next/server";
import { ANI_RECEIPT_CONFIG } from "../../../contracts/aniReceiptConfig";

export async function GET() {
  try {
    const res = await fetch(
      `https://base-sepolia.blockscout.com/api/v2/addresses/${ANI_RECEIPT_CONFIG.address}/logs`,
      { cache: "no-store" }
    );
    if (!res.ok) {
      return NextResponse.json({ items: [], error: `HTTP ${res.status}` }, { status: 502 });
    }
    const data = await res.json();
    return NextResponse.json({ items: data.items ?? [] });
  } catch (err) {
    return NextResponse.json(
      { items: [], error: err instanceof Error ? err.message : "Fetch failed" },
      { status: 502 }
    );
  }
}

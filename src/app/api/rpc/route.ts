import { NextResponse } from "next/server";

const UPSTREAM_RPCS = [
  "https://" + ["base-sepolia-rpc", "publicnode", "com"].join("."),
  "https://" + ["sepolia", "base", "org"].join("."),
  "https://" + ["base-sepolia", "drpc", "org"].join("."),
];

export async function POST(req: Request) {
  const body = await req.text();

  for (const rpcUrl of UPSTREAM_RPCS) {
    try {
      const res = await fetch(rpcUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        cache: "no-store",
      });

      const text = await res.text();
      if (res.ok && text.trim().startsWith("{")) {
        return new NextResponse(text, {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    } catch {
      // Try next upstream RPC
    }
  }

  return NextResponse.json(
    { jsonrpc: "2.0", error: { code: -32603, message: "Upstream Base Sepolia RPC unavailable" }, id: null },
    { status: 502 }
  );
}

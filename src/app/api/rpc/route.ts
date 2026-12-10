import { NextResponse } from "next/server";
import { ANI_RECEIPT_CONFIG } from "../../../contracts/aniReceiptConfig";

const UPSTREAM_RPCS = [
  "https://" + ["base-sepolia-rpc", "publicnode", "com"].join("."),
  "https://" + ["sepolia", "base", "org"].join("."),
  "https://" + ["base-sepolia", "drpc", "org"].join("."),
];

const ALLOWED_METHODS = new Set([
  "eth_call",
  "eth_getLogs",
  "eth_blockNumber",
  "eth_chainId",
]);

const ALLOWED_TARGETS = new Set([
  ANI_RECEIPT_CONFIG.address.toLowerCase(),
  "0xca11bde05977b3631167028862be2a173976ca11", // Canonical Multicall3 on Base Sepolia
]);

function isAllowedPayload(payload: unknown): boolean {
  const calls = Array.isArray(payload) ? payload : [payload];
  if (calls.length === 0 || calls.length > 50) return false;

  for (const item of calls) {
    if (!item || typeof item !== "object") return false;
    const { method, params } = item as { method?: unknown; params?: unknown };
    if (typeof method !== "string" || !ALLOWED_METHODS.has(method)) return false;

    if (method === "eth_call") {
      if (!Array.isArray(params) || !params[0] || typeof params[0] !== "object") return false;
      const to = (params[0] as { to?: unknown }).to;
      if (typeof to !== "string" || !ALLOWED_TARGETS.has(to.toLowerCase())) return false;
    }

    if (method === "eth_getLogs") {
      if (!Array.isArray(params) || !params[0] || typeof params[0] !== "object") return false;
      const address = (params[0] as { address?: unknown }).address;
      if (typeof address !== "string" || !ALLOWED_TARGETS.has(address.toLowerCase())) return false;
    }
  }
  return true;
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  if (rawBody.length > 32_768) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isAllowedPayload(parsed)) {
    return NextResponse.json(
      { jsonrpc: "2.0", error: { code: -32601, message: "Method or target contract not permitted" }, id: null },
      { status: 403 }
    );
  }

  for (const rpcUrl of UPSTREAM_RPCS) {
    try {
      const res = await fetch(rpcUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: rawBody,
        cache: "no-store",
      });

      const text = await res.text();
      if (res.ok && text.trim().startsWith("{") || (res.ok && text.trim().startsWith("["))) {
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

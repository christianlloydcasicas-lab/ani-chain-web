import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { keccak256, toHex, isAddress } from "viem";
import { baseSepolia } from "viem/chains";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";
import { enqueueRoleTx, publicClient } from "@/lib/relayerQueue";

type PilotRole = "warehouse" | "auditor" | "custody";
const attempts = new Map<string, { count: number; resetAt: number }>();

function checkLimit(ip: string): boolean {
  const e = attempts.get(ip);
  if (!e) return false;
  if (Date.now() > e.resetAt) { attempts.delete(ip); return false; }
  return e.count >= 5;
}

function failAttempt(ip: string) {
  const now = Date.now(), e = attempts.get(ip);
  if (!e || now > e.resetAt) attempts.set(ip, { count: 1, resetAt: now + 600_000 });
  else e.count += 1;
}

function boundStr(v: unknown, fb: string, max = 64): string {
  return (typeof v === "string" && v.trim() ? v.trim() : fb).slice(0, max);
}

function safeErr(err: unknown): { message: string; status: number } {
  const m = err instanceof Error ? err.message : "";
  if (m === "Unsupported role/action combination." || m.startsWith("Valid 0x")) return { message: m, status: 400 };
  if (m.includes("UnverifiedLender")) return { message: "Lender address is not verified on-chain.", status: 400 };
  if (m.includes("AccessControlUnauthorizedAccount")) { const addr = m.match(/0x[a-fA-F0-9]{40}/)?.[0] || "unknown"; return { message: `Relayer (${addr}) lacks RELAYER_ROLE.`, status: 403 }; }
  const reasonMatch = m.match(/reverted with the following reason:\s*([^\n]+)/i) || m.match(/reason:\s*([^\n]+)/i);
  if (reasonMatch?.[1]) return { message: `Contract reverted: ${reasonMatch[1].trim()}`, status: 400 };
  return { message: "Transaction simulation or broadcast reverted.", status: 500 };
}

function getKey(role: PilotRole): `0x${string}` | null {
  const raw = role === "warehouse" ? process.env.PILOT_WAREHOUSE_PRIVATE_KEY
    : role === "auditor" ? process.env.PILOT_AUDITOR_PRIVATE_KEY : process.env.PILOT_CUSTODY_PRIVATE_KEY;
  if (!raw) return null;
  const norm = (raw.startsWith("0x") ? raw : `0x${raw}`).trim();
  return /^0x[0-9a-fA-F]{64}$/.test(norm) ? (norm as `0x${string}`) : null;
}

function getPin(role: PilotRole): string | null {
  const p = (role === "warehouse" ? process.env.PILOT_WAREHOUSE_PIN
    : role === "auditor" ? process.env.PILOT_AUDITOR_PIN : process.env.PILOT_CUSTODY_PIN) || process.env.PILOT_ACCESS_PIN;
  return p ? p.trim() : null;
}

function verifyPin(a: string, b: string): boolean {
  const ba = Buffer.from(a.trim()), bb = Buffer.from(b.trim());
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (checkLimit(ip)) return NextResponse.json({ error: "Too many failed PIN attempts. Try again later." }, { status: 429 });

    const { pin, role, action, params } = (await req.json()) as {
      pin?: string; role?: PilotRole; action?: string; params?: Record<string, string>;
    };
    if (!role || !["warehouse", "auditor", "custody"].includes(role)) {
      return NextResponse.json({ error: "Invalid pilot role." }, { status: 400 });
    }
    const expected = getPin(role);
    if (!expected) return NextResponse.json({ error: `Server PIN for '${role}' not configured.` }, { status: 503 });
    if (!pin || !verifyPin(pin, expected)) {
      failAttempt(ip);
      return NextResponse.json({ error: `Invalid Pilot Access PIN for ${role} role.` }, { status: 401 });
    }
    attempts.delete(ip);

    const pk = getKey(role);
    if (!pk) return NextResponse.json({ error: `Server key for '${role}' not configured.` }, { status: 503 });

    const result = await enqueueRoleTx(pk, async ({ walletClient, account, nonce, lowBalanceWarning }) => {
      let functionName: "mintReceiptWithQuedan" | "updatePostDryingMetrics" | "flagCalamityImpairment" | "pledgeCollateralByRelayer" | "settleLoanByRelayer" | "redeemReceipt";
      let args: readonly unknown[];

      if (role === "warehouse" && action === "mintReceipt") {
        const pcicPolicyId = boundStr(params?.pcicPolicy, "PCIC-2026-PILOT", 48);
        const paperQuedanNo = boundStr(params?.paperQuedanNo, "QDN-2026-PILOT", 48);
        const depositor = (params?.depositor && isAddress(params.depositor.trim()) ? params.depositor.trim() : "0x6a7AF6c72Cf5e3040DBC0E7990dB39E6c31f607E") as `0x${string}`;
        functionName = "mintReceiptWithQuedan";
        args = [{
          commodity: Number(params?.commodity ?? 0),
          netWeightKg: BigInt(params?.weightKg || "5000"),
          moisturePercentage: BigInt(params?.moisture || "14"),
          storageLocation: boundStr(params?.location, "Pilot Warehouse #1", 64),
          coopId: boundStr(params?.coopId, "CDA-ISABELA-001", 48),
          pcicPolicyId, paperQuedanNo,
          priorWarehouseLienPhp: BigInt((params?.warehouseLienPhp || "0").replace(/[^0-9]/g, "") || "0"),
          qualityCertHash: keccak256(toHex(`${pcicPolicyId}-${paperQuedanNo}-${Date.now()}`)),
          depositor,
        }];
      } else if (role === "warehouse" && action === "updatePostDryingMetrics") {
        functionName = "updatePostDryingMetrics";
        args = [BigInt(params?.receiptId || "1"), BigInt(params?.driedWeightKg || "4850"), BigInt(params?.finalMoisture || "13")];
      } else if (role === "auditor" && action === "flagCalamityImpairment") {
        functionName = "flagCalamityImpairment";
        args = [BigInt(params?.receiptId || "1"), boundStr(params?.reason, "Verified moisture/calamity impairment", 128)];
      } else if (role === "custody" && action === "pledgeCollateral") {
        const rawLender = params?.lenderEscrow?.trim() || "0x6a7AF6c72Cf5e3040DBC0E7990dB39E6c31f607E";
        if (rawLender && !isAddress(rawLender)) throw new Error("Valid 0x address required for lenderEscrow.");
        const lender = (rawLender || account.address) as `0x${string}`;
        const zeroHash = "0x0000000000000000000000000000000000000000000000000000000000000000" as `0x${string}`;
        functionName = "pledgeCollateralByRelayer";
        args = [BigInt(params?.receiptId || "1"), lender, zeroHash];
      } else if (role === "custody" && action === "settleLoan") {
        const rawRecipient = params?.recipient?.trim() || "0x6a7AF6c72Cf5e3040DBC0E7990dB39E6c31f607E";
        if (rawRecipient && !isAddress(rawRecipient)) throw new Error("Valid 0x address required for recipient.");
        const recipient = (rawRecipient || account.address) as `0x${string}`;
        functionName = "settleLoanByRelayer";
        args = [BigInt(params?.receiptId || "1"), recipient, BigInt(params?.payoutAmount || "100000")];
      } else if ((role === "custody" || role === "warehouse") && action === "redeemReceipt") {
        functionName = "redeemReceipt";
        args = [BigInt(params?.receiptId || "1")];
      } else {
        throw new Error("Unsupported role/action combination.");
      }

      const { request } = await publicClient.simulateContract({
        address: ANI_RECEIPT_CONFIG.address, abi: ANI_RECEIPT_CONFIG.abi, functionName, args: args as never, account,
      });
      const hash = await walletClient.writeContract({ ...request, chain: baseSepolia, account, nonce });
      await publicClient.waitForTransactionReceipt({ hash, confirmations: 1 });
      return { txHash: hash, signer: account.address, lowBalanceWarning };
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (err: unknown) {
    const { message, status } = safeErr(err);
    return NextResponse.json({ error: message }, { status });
  }
}

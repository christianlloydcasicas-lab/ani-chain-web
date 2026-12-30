import { NextRequest, NextResponse } from "next/server";
import {
  createPublicClient,
  createWalletClient,
  http,
  keccak256,
  toHex,
  isAddress,
} from "viem";
import { baseSepolia } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";

type PilotRole = "warehouse" | "auditor" | "custody";

function getRoleKey(role: PilotRole): `0x${string}` | null {
  const raw =
    role === "warehouse"
      ? process.env.PILOT_WAREHOUSE_PRIVATE_KEY
      : role === "auditor"
        ? process.env.PILOT_AUDITOR_PRIVATE_KEY
        : process.env.PILOT_CUSTODY_PRIVATE_KEY;

  if (!raw) return null;
  const normalized = (raw.startsWith("0x") ? raw : `0x${raw}`).trim();
  return /^0x[0-9a-fA-F]{64}$/.test(normalized)
    ? (normalized as `0x${string}`)
    : null;
}

function getExpectedRolePin(role: PilotRole): string | null {
  const roleSpecific =
    role === "warehouse"
      ? process.env.PILOT_WAREHOUSE_PIN
      : role === "auditor"
        ? process.env.PILOT_AUDITOR_PIN
        : process.env.PILOT_CUSTODY_PIN;

  const pin = roleSpecific || process.env.PILOT_ACCESS_PIN;
  return pin ? pin.trim() : null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { pin, role, action, params } = body as {
      pin?: string;
      role?: PilotRole;
      action?: string;
      params?: Record<string, string>;
    };

    if (!role || !["warehouse", "auditor", "custody"].includes(role)) {
      return NextResponse.json({ error: "Invalid pilot role." }, { status: 400 });
    }

    const expectedPin = getExpectedRolePin(role);
    if (!expectedPin) {
      return NextResponse.json(
        { error: `Server PIN for role '${role}' is not configured yet.` },
        { status: 503 }
      );
    }

    if (!pin || pin.trim() !== expectedPin) {
      return NextResponse.json(
        { error: `Invalid Pilot Access PIN for ${role} role.` },
        { status: 401 }
      );
    }

    const pk = getRoleKey(role);
    if (!pk) {
      return NextResponse.json(
        { error: `Server key for role '${role}' is not configured in Vercel env.` },
        { status: 503 }
      );
    }

    const account = privateKeyToAccount(pk);
    const transport = process.env.BASE_SEPOLIA_RPC_URL
      ? http(process.env.BASE_SEPOLIA_RPC_URL)
      : http();

    const publicClient = createPublicClient({
      chain: baseSepolia,
      transport,
    });
    const walletClient = createWalletClient({
      account,
      chain: baseSepolia,
      transport,
    });

    let hash: `0x${string}`;

    if (role === "warehouse" && action === "mintReceipt") {
      const commodity = Number(params?.commodity ?? 0);
      const weightKg = BigInt(params?.weightKg || "5000");
      const moisture = BigInt(params?.moisture || "14");
      const location = (params?.location || "Pilot Warehouse #1").trim();
      const coopId = (params?.coopId || "CDA-ISABELA-001").trim();
      const pcicPolicy = (params?.pcicPolicy || "PCIC-2026-PILOT").trim();
      const paperQuedan = (params?.paperQuedanNo || "QDN-2026-PILOT").trim();
      const depositor =
        params?.depositor && isAddress(params.depositor.trim())
          ? (params.depositor.trim() as `0x${string}`)
          : account.address;

      const qualityCertHash = keccak256(
        toHex(`${pcicPolicy}-${paperQuedan}-${Date.now()}`)
      );

      hash = await walletClient.writeContract({
        address: ANI_RECEIPT_CONFIG.address,
        abi: ANI_RECEIPT_CONFIG.abi,
        functionName: "mintReceipt",
        args: [
          commodity,
          weightKg,
          moisture,
          location,
          coopId,
          pcicPolicy,
          qualityCertHash,
          depositor,
        ],
      });
    } else if (role === "warehouse" && action === "updatePostDryingMetrics") {
      const receiptId = BigInt(params?.receiptId || "1");
      const driedWeightKg = BigInt(params?.driedWeightKg || "4850");
      const finalMoisture = BigInt(params?.finalMoisture || "13");

      hash = await walletClient.writeContract({
        address: ANI_RECEIPT_CONFIG.address,
        abi: ANI_RECEIPT_CONFIG.abi,
        functionName: "updatePostDryingMetrics",
        args: [receiptId, driedWeightKg, finalMoisture],
      });
    } else if (role === "auditor" && action === "flagCalamityImpairment") {
      const receiptId = BigInt(params?.receiptId || "1");
      const reason = (params?.reason || "Verified moisture/calamity impairment").trim();

      hash = await walletClient.writeContract({
        address: ANI_RECEIPT_CONFIG.address,
        abi: ANI_RECEIPT_CONFIG.abi,
        functionName: "flagCalamityImpairment",
        args: [receiptId, reason],
      });
    } else if (role === "custody" && action === "pledgeCollateral") {
      const receiptId = BigInt(params?.receiptId || "1");
      const lenderEscrow =
        params?.lenderEscrow && isAddress(params.lenderEscrow.trim())
          ? (params.lenderEscrow.trim() as `0x${string}`)
          : account.address;

      hash = await walletClient.writeContract({
        address: ANI_RECEIPT_CONFIG.address,
        abi: ANI_RECEIPT_CONFIG.abi,
        functionName: "pledgeCollateral",
        args: [receiptId, lenderEscrow],
      });
    } else if (role === "custody" && action === "settleLoan") {
      const receiptId = BigInt(params?.receiptId || "1");
      const recipient =
        params?.recipient && isAddress(params.recipient.trim())
          ? (params.recipient.trim() as `0x${string}`)
          : account.address;
      const payoutAmount = BigInt(params?.payoutAmount || "0");

      hash = await walletClient.writeContract({
        address: ANI_RECEIPT_CONFIG.address,
        abi: ANI_RECEIPT_CONFIG.abi,
        functionName: "settleLoan",
        args: [receiptId, recipient, payoutAmount],
      });
    } else {
      return NextResponse.json(
        { error: "Unsupported role/action combination." },
        { status: 400 }
      );
    }

    await publicClient.waitForTransactionReceipt({ hash });

    return NextResponse.json({
      ok: true,
      txHash: hash,
      signer: account.address,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Transaction relay failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

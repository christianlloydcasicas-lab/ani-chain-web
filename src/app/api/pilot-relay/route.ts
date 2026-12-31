import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { keccak256, toHex, isAddress } from "viem";
import { baseSepolia } from "viem/chains";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";
import { enqueueRoleTx, publicClient } from "@/lib/relayerQueue";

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

function verifyPin(provided: string, expected: string): boolean {
  const a = Buffer.from(provided.trim());
  const b = Buffer.from(expected.trim());
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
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

    if (!pin || !verifyPin(pin, expectedPin)) {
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

    const result = await enqueueRoleTx(
      pk,
      async ({ walletClient, account, nonce, lowBalanceWarning }) => {
        let functionName:
          | "mintReceiptWithQuedan"
          | "updatePostDryingMetrics"
          | "flagCalamityImpairment"
          | "pledgeCollateral"
          | "settleLoan"
          | "redeemReceipt";
        let args: readonly unknown[];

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

          const priorLienPhp = BigInt((params?.warehouseLienPhp || "0").replace(/[^0-9]/g, "") || "0");
          functionName = "mintReceiptWithQuedan";
          args = [{
            commodity,
            netWeightKg: weightKg,
            moisturePercentage: moisture,
            storageLocation: location,
            coopId,
            pcicPolicyId: pcicPolicy,
            paperQuedanNo: paperQuedan,
            priorWarehouseLienPhp: priorLienPhp,
            qualityCertHash,
            depositor,
          }];
        } else if (role === "warehouse" && action === "updatePostDryingMetrics") {
          functionName = "updatePostDryingMetrics";
          args = [
            BigInt(params?.receiptId || "1"),
            BigInt(params?.driedWeightKg || "4850"),
            BigInt(params?.finalMoisture || "13"),
          ];
        } else if (role === "auditor" && action === "flagCalamityImpairment") {
          functionName = "flagCalamityImpairment";
          args = [
            BigInt(params?.receiptId || "1"),
            (params?.reason || "Verified moisture/calamity impairment").trim(),
          ];
        } else if (role === "custody" && action === "pledgeCollateral") {
          const lenderEscrow =
            params?.lenderEscrow && isAddress(params.lenderEscrow.trim())
              ? (params.lenderEscrow.trim() as `0x${string}`)
              : account.address;

          functionName = "pledgeCollateral";
          args = [BigInt(params?.receiptId || "1"), lenderEscrow];
        } else if (role === "custody" && action === "settleLoan") {
          const recipient =
            params?.recipient && isAddress(params.recipient.trim())
              ? (params.recipient.trim() as `0x${string}`)
              : account.address;

          functionName = "settleLoan";
          args = [
            BigInt(params?.receiptId || "1"),
            recipient,
            BigInt(params?.payoutAmount || "0"),
          ];
        } else if (
          (role === "custody" || role === "warehouse") &&
          action === "redeemReceipt"
        ) {
          functionName = "redeemReceipt";
          args = [BigInt(params?.receiptId || "1")];
        } else {
          throw new Error("Unsupported role/action combination.");
        }

        const { request } = await publicClient.simulateContract({
          address: ANI_RECEIPT_CONFIG.address,
          abi: ANI_RECEIPT_CONFIG.abi,
          functionName,
          args: args as never,
          account,
        });

        const hash = await walletClient.writeContract({
          ...request,
          chain: baseSepolia,
          account,
          nonce,
        });

        await publicClient.waitForTransactionReceipt({
          hash,
          confirmations: 1,
        });

        return {
          txHash: hash,
          signer: account.address,
          lowBalanceWarning,
        };
      }
    );

    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Transaction relay failed.";
    const status =
      message === "Unsupported role/action combination." ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

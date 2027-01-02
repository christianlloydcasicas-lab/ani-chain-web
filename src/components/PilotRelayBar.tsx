"use client";

import { useState, useEffect } from "react";
import { saveQuedanMeta } from "../lib/quedanMeta";
import { AniLogoMark } from "@/components/AniLogoMark";
import { ANI_RECEIPT_CONFIG } from "@/contracts/aniReceiptConfig";

export function PilotRelayBar({
  selectedReceiptId,
  onSuccess,
}: {
  selectedReceiptId: string;
  onSuccess?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [role, setRole] = useState<"warehouse" | "auditor" | "custody">("warehouse");
  const [action, setAction] = useState("mintReceipt");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [lowBalanceWarning, setLowBalanceWarning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [commodity, setCommodity] = useState("0");
  const [weightKg, setWeightKg] = useState("5000");
  const [moisture, setMoisture] = useState("14");
  const [coopId, setCoopId] = useState("CDA-ISABELA-001");
  const [location, setLocation] = useState("Pilot Warehouse #1");
  const [pcicPolicy, setPcicPolicy] = useState("PCIC-R02-2026-006");
  const [paperQuedanNo, setPaperQuedanNo] = useState("QDN-2026-0006");
  const [warehouseLienPhp, setWarehouseLienPhp] = useState("1200");

  const [targetId, setTargetId] = useState(selectedReceiptId || "1");
  const [driedWeight, setDriedWeight] = useState("4850");
  const [finalMoisture, setFinalMoisture] = useState("13");
  const [reason, setReason] = useState("Typhoon moisture damage verified on site");
  const [lenderEscrow, setLenderEscrow] = useState("");
  const [escrowMode, setEscrowMode] = useState<"default" | "custom">("default");

  useEffect(() => {
    if (selectedReceiptId) {
      setTargetId(selectedReceiptId);
    }
  }, [selectedReceiptId]);

  const handleRoleChange = (nextRole: "warehouse" | "auditor" | "custody") => {
    setRole(nextRole);
    setErrorMsg(null);
    setStatusMsg(null);
    setTxHash(null);
    if (nextRole === "warehouse") setAction("mintReceipt");
    if (nextRole === "auditor") setAction("flagCalamityImpairment");
    if (nextRole === "custody") setAction("pledgeCollateral");
  };

  const submitRelay = async () => {
    setLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);
    setTxHash(null);

    if (role === "warehouse" && action === "mintReceipt") {
      saveQuedanMeta(pcicPolicy, {
        paperQuedanNo: paperQuedanNo.trim() || "QDN-2026-PILOT",
        warehouseLienPhp: warehouseLienPhp.trim() || "0",
      });
    }

    try {
      const res = await fetch("/api/pilot-relay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          role,
          action,
          params: {
            commodity,
            weightKg,
            moisture,
            coopId,
            location,
            pcicPolicy,
            paperQuedanNo,
            warehouseLienPhp,
            receiptId: targetId,
            driedWeightKg: driedWeight,
            finalMoisture,
            reason,
            lenderEscrow: escrowMode === "custom" ? lenderEscrow.trim() : "",
            recipient: escrowMode === "custom" ? lenderEscrow.trim() : "",
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Relay request failed.");
      } else {
        setTxHash(data.txHash);
        setLowBalanceWarning(Boolean(data.lowBalanceWarning));
        setStatusMsg(
          `Confirmed on Base Sepolia by ${data.signer.slice(0, 6)}...${data.signer.slice(-4)}`
        );
        onSuccess?.();
      }
    } catch {
      setErrorMsg("Network error reaching pilot relayer.");
    } finally {
      setLoading(false);
    }
  };

  const explorerTxBase = "https://base-sepolia.blockscout.com/tx/";
  const inputClass =
    "w-full px-3.5 py-2.5 bg-[#f6faf7] border border-[#bdd3c6] rounded-[10px] text-[#09452C] placeholder:text-[#4b6658]/60 focus:outline-none focus:border-[#0DA86B]";

  return (
    <section className="rounded-[18px] bg-white border border-[#bdd3c6] p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <AniLogoMark className="w-10 h-10 shrink-0" mode="icon" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#09452C]">
                Shadow Pilot Relayer Console
              </h2>
              <span className="font-mono-code text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#14532d] border border-[#86efac]">
                ZERO-WALLET PIN ACCESS
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#4b6658] mt-1">
              Operate Warehouse, Auditor, or Bank Custody actions with a Pilot PIN — no MetaMask or test ETH required.
            </p>
            <p className="text-[11px] text-[#4b6658]/80 font-mono-code mt-0.5">
              Contract: {ANI_RECEIPT_CONFIG.address} · Base Sepolia (84532)
            </p>
          </div>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="px-4 py-2.5 text-sm bg-[#09452C] hover:bg-[#0DA86B] text-white font-semibold rounded-[10px] shadow-xs transition-colors cursor-pointer"
        >
          {open ? "Hide Pilot Console" : "Open Zero-Wallet Console"}
        </button>
      </div>

      {open && (
        <div className="pt-5 border-t border-[#d9e6de] space-y-4 text-sm">
          {lowBalanceWarning && (
            <div className="rounded-[10px] bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs text-amber-900 font-medium">
              Low Gas Alert: Relayer wallet balance is below 0.015 Base Sepolia ETH. Top up testnet funds soon.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#365343] mb-1.5">Pilot Access PIN</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter role-specific pilot PIN"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#365343] mb-1.5">Operator Role</label>
              <select
                value={role}
                onChange={(e) =>
                  handleRoleChange(e.target.value as "warehouse" | "auditor" | "custody")
                }
                className={inputClass}
              >
                <option value="warehouse">Warehouse Operator (Mint / Drying)</option>
                <option value="auditor">PCIC / Quality Auditor (Impairment)</option>
                <option value="custody">Coop Custody / Bank Escrow (Pledge / Settle / Redeem)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#365343] mb-1.5">Action</label>
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className={inputClass}
              >
                {role === "warehouse" && (
                  <>
                    <option value="mintReceipt">Mint Digital Quedan</option>
                    <option value="updatePostDryingMetrics">Update Post-Drying Weight</option>
                  </>
                )}
                {role === "auditor" && (
                  <option value="flagCalamityImpairment">Flag Calamity Impairment</option>
                )}
                {role === "custody" && (
                  <>
                    <option value="pledgeCollateral">Lock as Bank Collateral (Pledge)</option>
                    <option value="settleLoan">Settle Loan &amp; Release Lock</option>
                    <option value="redeemReceipt">Redeem &amp; Release Physical Grain</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {role === "warehouse" && action === "mintReceipt" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Commodity</label>
                <select value={commodity} onChange={(e) => setCommodity(e.target.value)} className={inputClass}>
                  <option value="0">Yellow Corn</option>
                  <option value="1">White Corn</option>
                  <option value="2">Palay Rice</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Net Dry Weight (kg)</label>
                <input value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Moisture (%)</label>
                <input value={moisture} onChange={(e) => setMoisture(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">CDA Coop ID</label>
                <input value={coopId} onChange={(e) => setCoopId(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Paper Quedan #</label>
                <input value={paperQuedanNo} onChange={(e) => setPaperQuedanNo(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">PCIC Policy ID</label>
                <input value={pcicPolicy} onChange={(e) => setPcicPolicy(e.target.value)} className={inputClass} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Warehouse Location</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Prior Warehouse Lien (PHP)</label>
                <input value={warehouseLienPhp} onChange={(e) => setWarehouseLienPhp(e.target.value)} className={inputClass} />
              </div>
            </div>
          )}

          {role === "warehouse" && action === "updatePostDryingMetrics" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Receipt ID</label>
                <input value={targetId} onChange={(e) => setTargetId(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Final Dried Weight (kg)</label>
                <input value={driedWeight} onChange={(e) => setDriedWeight(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Final Moisture (%)</label>
                <input value={finalMoisture} onChange={(e) => setFinalMoisture(e.target.value)} className={inputClass} />
              </div>
            </div>
          )}

          {role === "auditor" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Receipt ID</label>
                <input value={targetId} onChange={(e) => setTargetId(e.target.value)} className={inputClass} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Impairment / Inspection Reason</label>
                <input value={reason} onChange={(e) => setReason(e.target.value)} className={inputClass} />
              </div>
            </div>
          )}

          {role === "custody" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#365343] mb-1.5">Receipt ID</label>
                <input value={targetId} onChange={(e) => setTargetId(e.target.value)} className={inputClass} />
              </div>
              {action !== "redeemReceipt" && (
                <div className="md:col-span-2 space-y-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#365343] mb-1.5">
                      {action === "pledgeCollateral"
                        ? "Partner Rural Bank Escrow"
                        : "Settlement Release Destination"}
                    </label>
                    <select
                      value={escrowMode}
                      onChange={(e) => {
                        const mode = e.target.value as "default" | "custom";
                        setEscrowMode(mode);
                        if (mode === "default") setLenderEscrow("");
                      }}
                      className={inputClass}
                    >
                      <option value="default">
                        {action === "pledgeCollateral"
                          ? "Default Pilot Escrow — Region II Rural Bank (Zero-Wallet)"
                          : "Default Cooperative Treasury — CDA-ISABELA-001 (Zero-Wallet)"}
                      </option>
                      <option value="custom">Custom Verified 0x Address (Advanced)</option>
                    </select>
                  </div>
                  {escrowMode === "custom" && (
                    <input
                      value={lenderEscrow}
                      onChange={(e) => setLenderEscrow(e.target.value)}
                      placeholder="0x... verified lender or recipient address"
                      className={`${inputClass} font-mono-code text-xs`}
                    />
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={submitRelay}
              disabled={loading || !pin}
              className="px-5 py-2.5 bg-[#09452C] hover:bg-[#0DA86B] disabled:opacity-45 text-white text-sm font-semibold rounded-[10px] shadow-xs transition-colors cursor-pointer"
            >
              {loading ? "Signing & Confirming on Base Sepolia..." : "Execute via Pilot Relayer"}
            </button>
            {statusMsg && <span className="text-xs font-medium text-[#15803d]">{statusMsg}</span>}
            {txHash && (
              <a
                href={`${explorerTxBase}${txHash}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono-code font-semibold text-[#b45309] underline"
              >
                View Tx on Blockscout ↗
              </a>
            )}
            {errorMsg && <span className="text-xs font-medium text-rose-600">{errorMsg}</span>}
          </div>
        </div>
      )}
    </section>
  );
}

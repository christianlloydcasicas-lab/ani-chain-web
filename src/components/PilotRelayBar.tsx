"use client";

import { useState } from "react";
import { saveQuedanMeta } from "../lib/quedanMeta";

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
            receiptId: targetId,
            driedWeightKg: driedWeight,
            finalMoisture,
            reason,
            lenderEscrow,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Relay request failed.");
      } else {
        setTxHash(data.txHash);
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

  const explorerBase = ["https://sepolia.", "basescan.org/tx/"].join("");
  return (
    <section className="p-4 rounded-lg bg-emerald-950/30 border border-emerald-700/50 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Zero-Wallet Pilot Mode · Base Sepolia Testnet
          </span>
          <p className="text-sm text-slate-300">
            Operate Warehouse, Auditor, or Bank Custody actions with a Pilot PIN — no MetaMask or test ETH required.
          </p>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="px-3.5 py-2 text-xs font-semibold rounded bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition"
        >
          {open ? "Hide Pilot Console" : "Open Zero-Wallet Console"}
        </button>
      </div>

      {open && (
        <div className="pt-3 border-t border-emerald-800/50 space-y-4 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Pilot Access PIN</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter pilot PIN"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Operator Role</label>
              <select
                value={role}
                onChange={(e) =>
                  handleRoleChange(e.target.value as "warehouse" | "auditor" | "custody")
                }
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
              >
                <option value="warehouse">Warehouse Operator (Mint / Drying)</option>
                <option value="auditor">PCIC / Quality Auditor (Impairment)</option>
                <option value="custody">Coop Custody / Bank Escrow (Pledge / Settle)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Action</label>
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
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
                  </>
                )}
              </select>
            </div>
          </div>

          {role === "warehouse" && action === "mintReceipt" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Commodity</label>
                <select value={commodity} onChange={(e) => setCommodity(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded">
                  <option value="0">Yellow Corn</option>
                  <option value="1">White Corn</option>
                  <option value="2">Palay Rice</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Net Dry Weight (kg)</label>
                <input value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Moisture (%)</label>
                <input value={moisture} onChange={(e) => setMoisture(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">CDA Coop ID</label>
                <input value={coopId} onChange={(e) => setCoopId(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Paper Quedan #</label>
                <input value={paperQuedanNo} onChange={(e) => setPaperQuedanNo(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">PCIC Policy ID</label>
                <input value={pcicPolicy} onChange={(e) => setPcicPolicy(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-slate-400 mb-1">Warehouse Location</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Prior Warehouse Lien (PHP)</label>
                <input value={warehouseLienPhp} onChange={(e) => setWarehouseLienPhp(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
            </div>
          )}
          {role === "warehouse" && action === "updatePostDryingMetrics" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Receipt ID</label>
                <input value={targetId} onChange={(e) => setTargetId(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Final Dried Weight (kg)</label>
                <input value={driedWeight} onChange={(e) => setDriedWeight(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Final Moisture (%)</label>
                <input value={finalMoisture} onChange={(e) => setFinalMoisture(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
            </div>
          )}

          {role === "auditor" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Receipt ID</label>
                <input value={targetId} onChange={(e) => setTargetId(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-slate-400 mb-1">Impairment / Inspection Reason</label>
                <input value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
            </div>
          )}

          {role === "custody" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Receipt ID</label>
                <input value={targetId} onChange={(e) => setTargetId(e.target.value)} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-slate-400 mb-1">
                  {action === "pledgeCollateral" ? "Bank Escrow Address (optional)" : "Recipient Address (optional)"}
                </label>
                <input
                  value={lenderEscrow}
                  onChange={(e) => setLenderEscrow(e.target.value)}
                  placeholder="0x... (leave blank for default pilot escrow)"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded font-mono text-xs"
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={submitRelay}
              disabled={loading || !pin}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded"
            >
              {loading ? "Signing & Confirming on Base Sepolia..." : "Execute via Pilot Relayer"}
            </button>
            {statusMsg && <span className="text-xs text-emerald-400">{statusMsg}</span>}
            {txHash && (
              <a href={`${explorerBase}${txHash}`} target="_blank" rel="noreferrer" className="text-xs font-mono text-amber-300 underline">
                View Tx on Basescan ↗
              </a>
            )}
            {errorMsg && <span className="text-xs text-rose-400">{errorMsg}</span>}
          </div>
        </div>
      )}
    </section>
  );
}

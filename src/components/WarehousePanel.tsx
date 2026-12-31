"use client";

import { useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import { keccak256, toHex } from "viem";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";
import { saveQuedanMeta } from "../lib/quedanMeta";

export function WarehousePanel() {
  const { address } = useAccount();
  const { writeContract, isPending } = useWriteContract();

  const [commodity, setCommodity] = useState("0");
  const [weightKg, setWeightKg] = useState("5000");
  const [moisture, setMoisture] = useState("14");
  const [coopId, setCoopId] = useState("CDA-ISABELA-001");
  const [location, setLocation] = useState("Cauayan Warehouse #1, Isabela");
  const [pcicPolicy, setPcicPolicy] = useState("PCIC-R02-2026-005");
  const [paperQuedanNo, setPaperQuedanNo] = useState("QDN-2026-0005");
  const [warehouseLienPhp, setWarehouseLienPhp] = useState("1250");
  const [farmerAddr, setFarmerAddr] = useState("");

  const handleMint = () => {
    saveQuedanMeta(pcicPolicy, {
      paperQuedanNo: paperQuedanNo.trim() || "QDN-2026-PENDING",
      warehouseLienPhp: warehouseLienPhp.trim() || "0",
    });

    writeContract({
      ...ANI_RECEIPT_CONFIG,
      functionName: "mintReceiptWithQuedan",
      args: [{
        commodity: Number(commodity),
        netWeightKg: BigInt(weightKg),
        moisturePercentage: BigInt(moisture),
        storageLocation: location,
        coopId,
        pcicPolicyId: pcicPolicy,
        paperQuedanNo: paperQuedanNo.trim() || "QDN-2026-PENDING",
        priorWarehouseLienPhp: BigInt(warehouseLienPhp.replace(/[^0-9]/g, "") || "0"),
        qualityCertHash: keccak256(toHex(`${pcicPolicy}-${paperQuedanNo}-${Date.now()}`)),
        depositor: (farmerAddr || address) as `0x${string}`,
      }],
    });
  };

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-emerald-800/60 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-emerald-400">Warehouse Operator: Mint Receipt</h2>
        <span className="text-xs font-mono text-amber-300 bg-amber-950/60 border border-amber-700/50 px-2.5 py-1 rounded">
          Act No. 2137 Dual-Instrument Linked
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Commodity</label>
          <select
            value={commodity}
            onChange={(e) => setCommodity(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
          >
            <option value="0">Yellow Corn</option>
            <option value="1">White Corn</option>
            <option value="2">Palay Rice</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Net Weight (kg)</label>
          <input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            placeholder="Net Weight (kg)"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Moisture (%)</label>
          <input
            type="number"
            value={moisture}
            onChange={(e) => setMoisture(e.target.value)}
            placeholder="Moisture (%)"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Cooperative ID</label>
          <input
            type="text"
            value={coopId}
            onChange={(e) => setCoopId(e.target.value)}
            placeholder="Coop ID (e.g. CDA-ISABELA-001)"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Paper Quedan No. (Act No. 2137 Sec. 2b)</label>
          <input
            type="text"
            value={paperQuedanNo}
            onChange={(e) => setPaperQuedanNo(e.target.value)}
            placeholder="e.g. QDN-2026-0005"
            className="w-full px-3 py-2 bg-slate-950 border border-amber-700/60 rounded font-mono text-amber-200"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Prior Warehouse Lien in ₱ (Drying / Storage Fee)</label>
          <input
            type="text"
            value={warehouseLienPhp}
            onChange={(e) => setWarehouseLienPhp(e.target.value)}
            placeholder="e.g. 1250"
            className="w-full px-3 py-2 bg-slate-950 border border-amber-700/60 rounded font-mono text-amber-200"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Warehouse Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Warehouse Location"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">PCIC Policy ID</label>
          <input
            type="text"
            value={pcicPolicy}
            onChange={(e) => setPcicPolicy(e.target.value)}
            placeholder="PCIC Policy ID"
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs text-slate-400 mb-1">Farmer Depositor Wallet (defaults to connected wallet)</label>
          <input
            type="text"
            value={farmerAddr}
            onChange={(e) => setFarmerAddr(e.target.value)}
            placeholder="0x..."
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded font-mono"
          />
        </div>
      </div>
      <button
        disabled={isPending}
        onClick={handleMint}
        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded text-sm font-medium"
      >
        {isPending ? "Minting..." : "Mint Warehouse Receipt"}
      </button>
    </section>
  );
}

"use client";

import { useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import { keccak256, toHex } from "viem";
import { ANI_RECEIPT_CONFIG } from "../contracts/aniReceiptConfig";

export function WarehousePanel() {
  const { address } = useAccount();
  const { writeContract, isPending } = useWriteContract();

  const [commodity, setCommodity] = useState("0");
  const [weightKg, setWeightKg] = useState("5000");
  const [moisture, setMoisture] = useState("14");
  const [coopId, setCoopId] = useState("CDA-ISABELA-001");
  const [location, setLocation] = useState("Cauayan Warehouse #1, Isabela");
  const [pcicPolicy, setPcicPolicy] = useState("PCIC-R02-2026-001");
  const [farmerAddr, setFarmerAddr] = useState("");

  const handleMint = () => {
    writeContract({
      ...ANI_RECEIPT_CONFIG,
      functionName: "mintReceipt",
      args: [
        Number(commodity),
        BigInt(weightKg),
        BigInt(moisture),
        location,
        coopId,
        pcicPolicy,
        keccak256(toHex(`${pcicPolicy}-${Date.now()}`)),
        (farmerAddr || address) as `0x${string}`,
      ],
    });
  };

  return (
    <section className="p-5 rounded-lg bg-slate-900 border border-emerald-800/60 space-y-4">
      <h2 className="text-lg font-semibold text-emerald-400">Warehouse Operator: Mint Receipt</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <select
          value={commodity}
          onChange={(e) => setCommodity(e.target.value)}
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        >
          <option value="0">Yellow Corn</option>
          <option value="1">White Corn</option>
          <option value="2">Palay Rice</option>
        </select>
        <input
          type="number"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          placeholder="Net Weight (kg)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="number"
          value={moisture}
          onChange={(e) => setMoisture(e.target.value)}
          placeholder="Moisture (%)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="text"
          value={coopId}
          onChange={(e) => setCoopId(e.target.value)}
          placeholder="Coop ID (e.g. CDA-ISABELA-001)"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Warehouse Location"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="text"
          value={pcicPolicy}
          onChange={(e) => setPcicPolicy(e.target.value)}
          placeholder="PCIC Policy ID"
          className="px-3 py-2 bg-slate-950 border border-slate-700 rounded"
        />
        <input
          type="text"
          value={farmerAddr}
          onChange={(e) => setFarmerAddr(e.target.value)}
          placeholder="Farmer Depositor Wallet (defaults to your address)"
          className="md:col-span-2 px-3 py-2 bg-slate-950 border border-slate-700 rounded font-mono"
        />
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

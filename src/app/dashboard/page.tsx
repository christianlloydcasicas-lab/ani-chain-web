"use client";

import { useEffect, useState } from "react";
import { AniLogoMark } from "@/components/AniLogoMark";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useReadContract,
  useSwitchChain,
} from "wagmi";
import { ANI_RECEIPT_CONFIG } from "../../contracts/aniReceiptConfig";
import { ReceiptInspector } from "../../components/ReceiptInspector";
import { AdminPanel } from "../../components/AdminPanel";
import { WarehousePanel } from "../../components/WarehousePanel";
import { PostDryingPanel } from "../../components/PostDryingPanel";
import { LifecycleActionsPanel } from "../../components/LifecycleActionsPanel";
import { AuditorPanel } from "../../components/AuditorPanel";
import { AuditFeed } from "../../components/AuditFeed";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [selectedReceiptId, setSelectedReceiptId] = useState("3");
  useEffect(() => setMounted(true), []);

  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  const { data: adminRole } = useReadContract({
    ...ANI_RECEIPT_CONFIG,
    functionName: "DEFAULT_ADMIN_ROLE",
  });
  const { data: warehouseRole } = useReadContract({
    ...ANI_RECEIPT_CONFIG,
    functionName: "WAREHOUSE_OPERATOR_ROLE",
  });
  const { data: auditorRole } = useReadContract({
    ...ANI_RECEIPT_CONFIG,
    functionName: "AUDITOR_ROLE",
  });

  const { data: isAdmin } = useReadContract({
    ...ANI_RECEIPT_CONFIG,
    functionName: "hasRole",
    args: adminRole && address ? [adminRole, address] : undefined,
    query: { enabled: Boolean(adminRole && address) },
  });
  const { data: isWarehouse } = useReadContract({
    ...ANI_RECEIPT_CONFIG,
    functionName: "hasRole",
    args: warehouseRole && address ? [warehouseRole, address] : undefined,
    query: { enabled: Boolean(warehouseRole && address) },
  });
  const { data: isAuditor } = useReadContract({
    ...ANI_RECEIPT_CONFIG,
    functionName: "hasRole",
    args: auditorRole && address ? [auditorRole, address] : undefined,
    query: { enabled: Boolean(auditorRole && address) },
  });

  const wrongNetwork = mounted && isConnected && chainId !== ANI_RECEIPT_CONFIG.chainId;
  const roleLabel = isAdmin
    ? "Admin"
    : isWarehouse
      ? "Warehouse Operator"
      : isAuditor
        ? "Auditor"
        : "Farmer / Lender";

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <AniLogoMark className="w-9 h-9" />
          <div>
            <h1 className="text-2xl font-bold text-emerald-400">Ani Chain Dashboard</h1>
          <p className="text-xs text-slate-400 font-mono">
            Contract: {ANI_RECEIPT_CONFIG.address} (Base Sepolia)
          </p>
          </div>
        </div>

        {!mounted ? (
          <div className="h-9 w-32 bg-slate-800 rounded animate-pulse" />
        ) : isConnected ? (
          <div className="flex items-center gap-3">
            {wrongNetwork && (
              <button
                onClick={() => switchChain({ chainId: ANI_RECEIPT_CONFIG.chainId })}
                className="px-3 py-1.5 text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium rounded"
              >
                Switch to Base Sepolia
              </button>
            )}
            <div className="text-right text-xs">
              <p className="font-mono text-slate-200">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </p>
              <p className="text-emerald-400">{roleLabel}</p>
            </div>
            <button
              onClick={() => disconnect()}
              className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 rounded"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={() => connect({ connector: connectors[0] })}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded"
          >
            Connect Wallet
          </button>
        )}
      </header>

      <ReceiptInspector key={selectedReceiptId} lookupId={selectedReceiptId} onChangeId={setSelectedReceiptId} />
      {mounted && isAdmin && <AdminPanel />}
      {mounted && isWarehouse && (
        <>
          <WarehousePanel />
          <PostDryingPanel key={`pd-${selectedReceiptId}`} selectedReceiptId={selectedReceiptId} />
        </>
      )}
      {mounted && isAuditor && <AuditorPanel key={`au-${selectedReceiptId}`} selectedReceiptId={selectedReceiptId} />}
      {mounted && isConnected && <LifecycleActionsPanel receiptId={selectedReceiptId} onChangeId={setSelectedReceiptId} />}
      {mounted && <AuditFeed onSelectReceipt={(id) => { setSelectedReceiptId(id); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}
    </main>
  );
}

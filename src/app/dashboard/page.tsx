"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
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
import { PilotRelayBar } from "../../components/PilotRelayBar";
import { AdminPanel } from "../../components/AdminPanel";
import { WarehousePanel } from "../../components/WarehousePanel";
import { PostDryingPanel } from "../../components/PostDryingPanel";
import { LifecycleActionsPanel } from "../../components/LifecycleActionsPanel";
import { AuditorPanel } from "../../components/AuditorPanel";
import { AuditFeed } from "../../components/AuditFeed";

export default function DashboardConsolePage() {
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
        : "Public / Farmer / Lender";

  return (
    <div className="min-h-screen bg-[#f6faf7] text-[#09452C]">
      <div className="bg-[#09452C] border-b border-[#0DA86B]/40 px-4 py-2 text-center font-mono-code text-xs text-[#ecfdf5]">
        <span className="inline-block w-2 h-2 rounded-full bg-[#fbbf24] mr-2 align-middle" />
        TESTNET PROTOTYPE · Walletless Public Audit Mode Active (Connect MetaMask only for write transactions)
      </div>

      <Navbar />

      <main className="max-w-[1180px] mx-auto px-6 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-white border border-[#bdd3c6] p-6 shadow-xs">
          <div className="flex items-center gap-3.5">
            <AniLogoMark className="w-10 h-10" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-[#09452C]">
                  Operator &amp; Audit Console
                </h1>
                <span className="font-mono-code text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#14532d] border border-[#86efac]">
                  {isConnected ? roleLabel : "ZERO-WALLET AUDIT MODE"}
                </span>
              </div>
              <p className="text-xs text-[#4b6658] font-mono-code mt-1">
                Contract: {ANI_RECEIPT_CONFIG.address} · Base Sepolia (84532)
              </p>
            </div>
          </div>

          {!mounted ? (
            <div className="h-9 w-36 bg-[#e5efe9] rounded-[10px] animate-pulse" />
          ) : isConnected ? (
            <div className="flex flex-wrap items-center gap-3">
              {wrongNetwork && (
                <button
                  onClick={() => switchChain({ chainId: ANI_RECEIPT_CONFIG.chainId })}
                  className="px-3.5 py-2 text-xs bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-[10px] cursor-pointer"
                >
                  Switch to Base Sepolia
                </button>
              )}
              <div className="text-right text-xs bg-[#f6faf7] border border-[#d9e6de] px-3 py-1.5 rounded-[10px]">
                <p className="font-mono-code font-semibold text-[#09452C]">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </p>
                <p className="text-[#0DA86B] font-medium">{roleLabel}</p>
              </div>
              <button
                onClick={() => disconnect()}
                className="px-3.5 py-2 text-xs font-semibold bg-white border border-[#bdd3c6] text-[#09452C] hover:border-rose-400 hover:text-rose-700 rounded-[10px] cursor-pointer"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={() => connect({ connector: connectors[0] })}
              className="px-4 py-2.5 text-sm bg-[#09452C] hover:bg-[#0DA86B] text-white font-semibold rounded-[10px] shadow-xs transition-colors cursor-pointer"
            >
              Connect Signer Wallet
            </button>
          )}
        </div>

        <PilotRelayBar selectedReceiptId={selectedReceiptId} />

        <ReceiptInspector
          key={selectedReceiptId}
          lookupId={selectedReceiptId}
          onChangeId={setSelectedReceiptId}
        />

        {mounted && isAdmin && <AdminPanel />}
        {mounted && isWarehouse && (
          <>
            <WarehousePanel />
            <PostDryingPanel
              key={`pd-${selectedReceiptId}`}
              selectedReceiptId={selectedReceiptId}
            />
          </>
        )}
        {mounted && isAuditor && (
          <AuditorPanel
            key={`au-${selectedReceiptId}`}
            selectedReceiptId={selectedReceiptId}
          />
        )}
        {mounted && isConnected && (
          <LifecycleActionsPanel
            receiptId={selectedReceiptId}
            onChangeId={setSelectedReceiptId}
          />
        )}

        {mounted && (
          <AuditFeed
            onSelectReceipt={(id) => {
              setSelectedReceiptId(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </main>
    </div>
  );
}

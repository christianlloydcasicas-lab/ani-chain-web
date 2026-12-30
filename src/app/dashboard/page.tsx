"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { PilotRelayBar } from "@/components/PilotRelayBar";
import { ReceiptInspector } from "@/components/ReceiptInspector";
import { AuditFeed } from "@/components/AuditFeed";

export default function DashboardConsolePage() {
  const [mounted, setMounted] = useState(false);
  const [selectedReceiptId, setSelectedReceiptId] = useState("3");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => setMounted(true), []);

  return (
    <div className="min-h-screen bg-[#f6faf7] text-[#09452C]">
      <div className="bg-[#09452C] border-b border-[#0DA86B]/40 px-4 py-2 text-center font-mono-code text-xs text-[#ecfdf5]">
        <span className="inline-block w-2 h-2 rounded-full bg-[#fbbf24] mr-2 align-middle" />
        SHADOW PILOT CONSOLE · Zero-Wallet PIN Mode Active (No MetaMask or test ETH required)
      </div>

      <Navbar />

      <main className="max-w-[1180px] mx-auto px-6 py-10 space-y-8">
        <PilotRelayBar
          selectedReceiptId={selectedReceiptId}
          onSuccess={() => setRefreshKey((k) => k + 1)}
        />

        <ReceiptInspector
          key={`${selectedReceiptId}-${refreshKey}`}
          lookupId={selectedReceiptId}
          onChangeId={setSelectedReceiptId}
        />

        {mounted && (
          <AuditFeed
            key={`feed-${refreshKey}`}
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

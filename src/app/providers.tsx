"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider, createConfig, http, fallback, custom } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { injected } from "wagmi/connectors";
import { useState } from "react";

const config = createConfig({
  chains: [baseSepolia],
  connectors: [injected()],
  transports: {
    [baseSepolia.id]: fallback([
      http("https://sepolia.base.org"),
      http(typeof window !== "undefined" ? window.location.origin + "/api/rpc" : "https://base-sepolia-rpc.publicnode.com"),
      ...(typeof window !== "undefined" && (window as unknown as { ethereum?: unknown }).ethereum
        ? [custom((window as unknown as { ethereum: Parameters<typeof custom>[0] }).ethereum)]
        : []),
    ]),
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}

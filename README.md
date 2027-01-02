# Ani Chain — Web Dashboard & Mobile QR Verifier (`ani-chain-web`)

**Ani Chain Web** is the Next.js operator portal, lender audit registry, and smartphone QR verification app for the **Ani Chain** tokenized warehouse receipt protocol on **Base Sepolia**.

* **Live Production App:** [https://ani-chain-web.vercel.app](https://ani-chain-web.vercel.app)
* **Smart Contract (`Base Sepolia`):** [`0x6ff69fbB5AC3bDC36aB236c3A6ae75557d95EB74`](https://base-sepolia.blockscout.com)

---

## Protocol Litepaper (v1.0)

- **Download PDF (GitHub):** [AniChain Protocol Litepaper v1.0](./public/AniChain_Protocol_Litepaper_v1.pdf)
- **Live Web Mirror:** [ani-chain-web.vercel.app/AniChain_Protocol_Litepaper_v1.pdf](https://vercel.app)
- **Scope:** ERC-1155 Digital Quedan state machine, anti-double-pledging transfer locks, Philippine statutory alignment (Act No. 2137 & RA 11057 PPSA), Halmos & Slither formal verification, B2B revenue model, and 2026–2028 PSA-anchored regional rollout.

## Key Features & Architecture

* **Walletless Public Audit Mode:** Anyone visiting the dashboard or scanning a sack QR tag can read real-time warehouse receipt data directly from Base Sepolia without installing MetaMask.
* **Printable Warehouse Sack QR Tags (`ReceiptInspector.tsx`):** Generates instant QR codes and print-ready physical sack labels linking directly to `/verify?id=<receiptId>`.
* **Mobile Smartphone Verification (`/verify?id=<id>`):** Uses multi-RPC fallback (`viem`) to display a mobile-optimized verification card showing live status (`MINTED`, `PLEDGED AS COLLATERAL`, `SETTLED`, `REDEEMED`, `IMPAIRED`), net weight, moisture content, cooperative ID, PCIC policy number, and a one-tap link to Blockscout ERC-1155 token history.
* **Live On-Chain Receipt Registry (`AuditFeed.tsx`):** Auto-syncs every 10 seconds to index all minted warehouse receipts and filter by status.
* **Role-Gated Operator & Lender Console (`LifecycleActionsPanel.tsx`):** Connecting MetaMask dynamically unlocks authorized write actions based on the connected wallet's on-chain `AccessControl` role.

---

## Tech Stack

* **Framework:** Next.js 16 (App Router, Turbopack) + TypeScript
* **Web3 Client:** `wagmi` v2 + `viem` v2 (Base Sepolia multi-RPC transport)
* **UI & QR Generation:** Tailwind CSS + `qrcode.react`
* **Hosting:** Vercel

---

## Local Development Setup

### Prerequisites
* **Node.js** `v20+` (LTS)
* **MetaMask** browser extension configured for **Base Sepolia** (`Chain ID: 84532`) for testing write transactions

### Run Locally
```bash
git clone <your-repo-url>/ani-chain-web.git
cd ani-chain-web
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Live Demo Walkthrough

1. **Inspect Receipts (No Wallet Required):**
   * Visit **[https://ani-chain-web.vercel.app](https://ani-chain-web.vercel.app)**.
   * Click any row (`#1`, `#2`, or `#3`) in the **Live On-Chain Receipt Registry** to inspect its commodity, dry weight, moisture level, cooperative ID (`CDA-ISABELA-001`), PCIC policy (`PCIC-R02-2026-001`), and current lifecycle status.
2. **Scan Sack QR Code on Mobile:**
   * Point any smartphone camera at the QR code inside **Inspect Warehouse Receipt** (or click **Print Sack Tag**).
   * Your phone opens `https://ani-chain-web.vercel.app<id>` and links straight to the receipt's ERC-1155 token history on Base Sepolia Blockscout.
3. **Execute Role-Gated Transactions (MetaMask Required):**
   * Click **Connect Wallet** in the top-right header on Base Sepolia to access authorized cooperative approval, receipt minting, collateral pledging, loan settlement, redemption, or PCIC impairment panels.

---

## License
MIT

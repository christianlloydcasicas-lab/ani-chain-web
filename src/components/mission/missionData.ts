export interface Pillar {
  badge: string;
  title: string;
  description: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  status: string;
  statusStyle: string;
  description: string;
  impact: string;
}

export interface RegionNode {
  id: string;
  shortLabel: string;
  stage: string;
  timeline: string;
  status: "LIVE BEACHHEAD" | "WAVE 1" | "WAVE 2" | "WAVE 3";
  regionName: string;
  shortName: string;
  focusProvinces: string;
  cx: number;
  cy: number;
  palay2026: {
    headline: string;
    volume: string;
    yieldHa: string;
    nationalRank: string;
  };
  corn2026: {
    headline: string;
    volume: string;
    mix: string;
    nationalRank: string;
  };
  catalyst: string;
  targetCoops: string;
}

export const ANIRECEIPT_ADDRESS = "0x6ff69fbB5AC3bDC36aB236c3A6ae75557d95EB74" as const;

export const ANIRECEIPT_ABI = [
  {
    inputs: [],
    name: "nextReceiptId",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

export const PILLARS: Pillar[] = [
  {
    badge: "ERC-1155 ESCROW LOCK",
    title: "Zero Double-Pledging",
    description:
      "Once a Digital Quedan is pledged to a lender, on-chain transfer locks prevent the underlying grain from being re-pledged or redeemed until the loan is settled.",
  },
  {
    badge: "WALLETLESS QR AUDIT",
    title: "Instant Field & Bank Verification",
    description:
      "Every sack tag carries a QR code linked directly to live on-chain weight, moisture, CDA cooperative ID, and PCIC insurance records—verifiable on any smartphone without a crypto wallet.",
  },
  {
    badge: "HALMOS & SLITHER VERIFIED",
    title: "Bank-Grade Security",
    description:
      "Our AniReceipt smart contracts are hardened with formal mathematical verification (Halmos) and static analysis (Slither) to enforce strict separation between warehouse operators, lenders, and claims auditors.",
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "PHASE 01",
    title: "Digital Quedan Core & QR Verification",
    status: "LIVE ON BASE SEPOLIA",
    statusStyle: "bg-[#059669]/15 text-[#065f46] border-[#059669]/30",
    description:
      "Tokenized ERC-1155 warehouse receipts with CDA cooperative verification, post-drying shrinkage updates, on-chain collateral lien locking, PCIC calamity impairment flagging, and walletless smartphone QR sack verification.",
    impact:
      "Proves end-to-end receipt integrity and eliminates double-pledging risk during shadow pilots with Isabela cooperatives and lenders.",
  },
  {
    phase: "PHASE 02",
    title: "Gasless Operator UX & Partial Loan Releases",
    status: "Q1–Q2 2027",
    statusStyle: "bg-amber-500/15 text-amber-900 border-amber-500/30",
    description:
      "Sponsored meta-transactions (account abstraction) so warehouse staff and rural bank officers sign actions via standard web logins, alongside tranche-based escrow releases as stored grain is sold in batches.",
    impact:
      "Removes all cryptocurrency friction for non-technical staff and lets cooperatives repay loans flexibly without unlocking entire warehouse lots at once.",
  },
  {
    phase: "PHASE 03",
    title: "PCIC Claim Automation & Farmer Credit Passports",
    status: "Q3–Q4 2027",
    statusStyle: "bg-[#1e3a2e]/10 text-[#1e3a2e] border-[#1e3a2e]/25",
    description:
      "Direct oracle verification for PCIC typhoon/flood indemnity claims and privacy-preserving harvest track records built from verified deliveries and on-time loan repayments.",
    impact:
      "Accelerates insurance payouts after severe weather and helps reliable smallholder farmers qualify for lower-interest pre-harvest input loans.",
  },
  {
    phase: "PHASE 04",
    title: "Institutional Offtaker Portal & Peso Settlement Rails",
    status: "2028",
    statusStyle: "bg-[#1e3a2e]/10 text-[#1e3a2e] border-[#1e3a2e]/25",
    description:
      "Direct grain bidding for accredited millers and food processors, paired with automated payment splitting across BSP-compliant banking rails and regulated PHP stablecoins.",
    impact:
      "Connects cooperatives directly to institutional buyers while automatically settling bank liens and routing net harvest profits straight to farmers.",
  },
];

export const EXPANSION_REGIONS: RegionNode[] = [
  {
    id: "region-02",
    shortLabel: "R02 · Isabela (LIVE)",
    stage: "STAGE 01 · BEACHHEAD",
    timeline: "Active Pilot (2026–Q1 2027)",
    status: "LIVE BEACHHEAD",
    regionName: "Region II · Cagayan Valley",
    shortName: "Cagayan Valley",
    focusProvinces: "Isabela (Ilagan, Cauayan, Santiago) → Cagayan",
    cx: 175,
    cy: 76,
    palay2026: {
      headline: "PSA 2026 Q2 & Q3 National Leader",
      volume: "1.20M MT (Q2) · 375.40K MT (Q3)",
      yieldHa: "5.02 MT/ha (Q2) · 4.91 MT/ha #1 (Q3)",
      nationalRank: "#1 National Share (25.8% in Q2 2026)",
    },
    corn2026: {
      headline: "PSA 2026 Q1 Top Corn Producer",
      volume: "421.91K MT (Q1) · Record Q2 Output",
      mix: "Yellow Corn Dominant (₱16.01/kg avg farmgate)",
      nationalRank: "#1 Corn Granary (Isabela ~21% annual share)",
    },
    catalyst:
      "High typhoon exposure makes on-chain PCIC calamity flagging immediately valuable to local rural banks and drying/silo facilities.",
    targetCoops: "2–4 CDA Grain Cooperatives",
  },
  {
    id: "region-03",
    shortLabel: "R03 · Central Luzon",
    stage: "STAGE 02 · WAVE 1",
    timeline: "Q2–Q3 2027",
    status: "WAVE 1",
    regionName: "Region III · Central Luzon",
    shortName: "Central Luzon",
    focusProvinces: "Nueva Ecija (Cabanatuan), Tarlac",
    cx: 144,
    cy: 132,
    palay2026: {
      headline: "PSA 2026 Highest Yielding Rice Bowl",
      volume: "826.10K MT (Q1) · 1.10M MT (Q2)",
      yieldHa: "5.31 MT/ha (Q1) · 5.94 MT/ha #1 (Q2)",
      nationalRank: "#1 in Q1 (18.8%) · #2 in Q2 (23.7%)",
    },
    corn2026: {
      headline: "Secondary Dry-Season Rotation Crop",
      volume: "184.84K ha irrigated rice-corn belt",
      mix: "Irrigated Ecosystem (>86% national Q2 share)",
      nationalRank: "Top Rural Bank & RCEF Warehouse Density",
    },
    catalyst:
      "Contiguous rural bank correspondent networks with Isabela plus DA's 5,000-MT Cabanatuan storage hub enable rapid bank underwriting.",
    targetCoops: "10+ Accredited Rice Cooperatives",
  },
  {
    id: "region-10",
    shortLabel: "R10 · Bukidnon",
    stage: "STAGE 03 · WAVE 2",
    timeline: "Q4 2027–Q1 2028",
    status: "WAVE 2",
    regionName: "Region X · Northern Mindanao",
    shortName: "Northern Mindanao",
    focusProvinces: "Bukidnon (Valencia, Malaybalay), Misamis Oriental",
    cx: 242,
    cy: 312,
    palay2026: {
      headline: "PSA 2026 Top-3 Yield Performer",
      volume: "High-efficiency irrigated river basins",
      yieldHa: "4.85 MT/ha (#3 National Yield in Q3 2026)",
      nationalRank: "Bukidnon generates >70% of regional palay",
    },
    corn2026: {
      headline: "PSA 2026 Record Q2 Corn Expansion",
      volume: "126,599 MT in Q2 2026 (+13.7% YoY)",
      mix: "Yellow Corn +21.2% YoY (Bukidnon 54.8% share)",
      nationalRank: "Mindanao's #1 Commercial Feed-Corn Hub",
    },
    catalyst:
      "Sits outside the main Luzon typhoon belt for portfolio risk diversification and connects directly to major feed-mill offtakers in Bukidnon/CDO.",
    targetCoops: "30+ Regional Grain & Feed Co-ops",
  },
  {
    id: "region-12-barmm",
    shortLabel: "R12 & BARMM",
    stage: "STAGE 04 · WAVE 3",
    timeline: "2028 Rollout",
    status: "WAVE 3",
    regionName: "Region XII & BARMM · Southern Grain Belt",
    shortName: "SOCCSKSARGEN / BARMM",
    focusProvinces: "South Cotabato, Sultan Kudarat, Maguindanao",
    cx: 238,
    cy: 356,
    palay2026: {
      headline: "PSA 2026 Q3 Wet-Season Powerhouse",
      volume: "375.33K MT (SOCCSKSARGEN) · 290.20K MT (BARMM)",
      yieldHa: "103.61K ha #1 harvested area in Q3 2026",
      nationalRank: "#2 & #3 National Share (21.6% combined in Q3)",
    },
    corn2026: {
      headline: "PSA 2026 Q1 National Corn Co-Leader",
      volume: "392.29K MT in BARMM (Q1 2026)",
      mix: "Dual White & Yellow Corn Surplus Corridor",
      nationalRank: "#2 National Q1 Corn Output",
    },
    catalyst:
      "Bridges severe formal rural credit gaps using battle-tested Digital Quedan underwriting alongside LandBank/DBP development facilities.",
    targetCoops: "75+ Cooperatives & Agro-Enterprises",
  },
];

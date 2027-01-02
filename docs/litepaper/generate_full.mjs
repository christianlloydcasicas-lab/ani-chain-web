import fs from "fs";
import path from "path";

const wordmarkB64 = fs.existsSync("public/ani-wordmark.png")
  ? "data:image/png;base64," + fs.readFileSync("public/ani-wordmark.png").toString("base64")
  : "";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>AniChain Protocol Litepaper v1.0</title>
  <style>
    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #0b1f16; background: #fff; }
    .page { width: 210mm; height: 297mm; padding: 16mm 18mm 18mm; page-break-after: always; position: relative; overflow: hidden; }
    .page:last-child { page-break-after: auto; }
    .cover { background: radial-gradient(circle at 50% 42%, #0e5438 0%, #062116 78%, #04150e 100%); color: #eef6f1; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; padding: 22mm 18mm; }
    .cover-logo { background: #ffffff; padding: 10px 24px; border-radius: 14px; box-shadow: 0 12px 32px rgba(0,0,0,0.35); }
    .cover-logo img { height: 48px; width: auto; display: block; }
    .cover-title { font-size: 40px; font-weight: 800; letter-spacing: 0.08em; margin: 0; line-height: 1.15; }
    .cover-pill { display: inline-block; margin-top: 16px; border: 1.5px solid #34d399; background: rgba(5,150,105,0.2); color: #6ee7b7; padding: 7px 26px; border-radius: 999px; font-size: 13px; font-weight: 700; letter-spacing: 0.25em; }
    .cover-pillars { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 155mm; }
    .pillar-box { background: rgba(11,31,22,0.72); border: 1px solid rgba(52,211,153,0.35); border-radius: 12px; padding: 12px 14px; text-align: left; }
    .pillar-box strong { display: block; color: #34d399; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 4px; }
    .pillar-box span { font-size: 11px; color: #d1fae5; line-height: 1.4; }
    .topbar { background: linear-gradient(90deg, #09452c 0%, #059669 100%); color: #fff; margin: -16mm -18mm 16px; padding: 11mm 18mm 8mm; display: flex; justify-content: space-between; align-items: center; }
    .topbar-left { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
    .topbar-right { background: #fff; padding: 4px 10px; border-radius: 6px; }
    .topbar-right img { height: 22px; display: block; }
    h2 { color: #09452c; font-size: 20px; margin: 0 0 10px; }
    h3 { color: #0b1f16; font-size: 13.5px; margin: 14px 0 6px; }
    p, li { font-size: 11.5px; line-height: 1.62; color: #243b30; margin: 0 0 10px; }
    ul { padding-left: 18px; margin: 0 0 12px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 12px 0; }
    .card { background: #f2f7f4; border: 1px solid #bdd3c6; border-radius: 10px; padding: 12px 14px; }
    .card h4 { margin: 0 0 5px; font-size: 12.5px; color: #09452c; }
    .card p { margin: 0; font-size: 11px; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 10.8px; }
    th { background: #09452c; color: #fff; text-align: left; padding: 8px 10px; }
    td { border: 1px solid #d9e6de; padding: 7px 10px; vertical-align: top; color: #243b30; }
    tr:nth-child(even) td { background: #f7fbf9; }
    .arch-box { background: #0b1f16; color: #eef6f1; border-radius: 14px; padding: 14px; margin-top: 10px; }
    .arch-row { display: grid; grid-template-columns: 1fr 1.15fr 1fr; gap: 10px; align-items: stretch; }
    .arch-col { background: #123325; border: 1px solid #2d5a44; border-radius: 10px; padding: 10px; }
    .arch-col h5 { margin: 0 0 6px; color: #34d399; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; }
    .arch-item { background: #09452c; border: 1px solid #34d399; border-radius: 6px; padding: 6px 8px; font-size: 10px; margin-bottom: 6px; color: #ecfdf5; }
    .footer { position: absolute; bottom: 10mm; left: 18mm; right: 18mm; border-top: 1px solid #d9e6de; padding-top: 6px; display: flex; justify-content: space-between; font-size: 9.5px; color: #4b6658; }
    code { font-family: monospace; background: #e8f3ed; padding: 1px 4px; border-radius: 4px; font-size: 10px; color: #065f46; }
  </style>
</head>
<body>

  <!-- PAGE 1: COVER -->
  <div class="page cover">
    ${wordmarkB64 ? `<div class="cover-logo"><img src="${wordmarkB64}" alt="AniChain" /></div>` : `<div style="font-weight:800;letter-spacing:0.2em;color:#34d399;">ANICHAIN LABS</div>`}
    <div>
      <h1 class="cover-title">ANICHAIN<br/>PROTOCOL</h1>
      <div class="cover-pill">LITEPAPER v1.0</div>
      <p style="color:#d1fae5; max-width:440px; margin:20px auto 0; font-size:13px;">
        Verifiable Digital Warehouse Receipts &amp; Non-Double-Pledgeable Agricultural Collateral Infrastructure on Base
      </p>
    </div>
    <div class="cover-pillars">
      <div class="pillar-box"><strong>ERC-1155 Quedan Engine</strong><span>On-chain lien locking prevents double-pledging of stored grain lots.</span></div>
      <div class="pillar-box"><strong>Statutory Alignment</strong><span>Engineered for Act No. 2137 &amp; Republic Act No. 11057 (PPSA).</span></div>
      <div class="pillar-box"><strong>Formally Verified</strong><span>Audited with Halmos symbolic proofs &amp; Slither static analysis.</span></div>
      <div class="pillar-box"><strong>Walletless QR Audit</strong><span>Smartphone sack tag verification with zero Web3 onboarding friction.</span></div>
    </div>
    <div style="font-size:10px; color:#8fa89b; width:100%; display:flex; justify-content:space-between;">
      <span>© 2026–2027 AniChain Labs · Philippines</span>
      <span>ani-chain-web.vercel.app</span>
    </div>
  </div>

  <!-- PAGE 2: DISCLAIMER -->
  <div class="page">
    <div class="topbar"><span class="topbar-left">ANICHAIN PROTOCOL LITEPAPER</span>${wordmarkB64 ? `<span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span>` : ""}</div>
    <h2>Disclaimer &amp; Regulatory Scope</h2>
    <p>Certain statements herein constitute forward-looking statements regarding technical milestones, cooperative pilots, and regional expansion targets across the Philippines. Actual outcomes depend on regulatory guidance, partner bank underwriting policies, and agricultural market conditions.</p>
    <p><strong>Non-Custodial Software Posture:</strong> AniChain Labs is an independent agricultural fintech software R&amp;D initiative. AniChain Labs is not a Bangko Sentral ng Pilipinas (BSP)-supervised bank, lending institution, insurance carrier, or bonded warehouseman. Physical grain custody remains exclusively with Cooperative Development Authority (CDA)-accredited warehouse facilities.</p>
    <p><strong>Testnet Prototype Notice:</strong> Smart contracts referenced in this Litepaper are currently deployed on the Base Sepolia testnet (<code>Chain ID: 84532</code>) for institutional pilot evaluation and technical demonstration. Nothing in this document constitutes financial, legal, tax, or investment advice.</p>
    <div class="footer"><span>AniChain Labs · Independent Agri-Fintech R&amp;D</span><span>Page 2</span></div>
  </div>

  <!-- PAGE 3: EXECUTIVE SUMMARY -->
  <div class="page">
    <div class="topbar"><span class="topbar-left">ANICHAIN PROTOCOL LITEPAPER</span>${wordmarkB64 ? `<span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span>` : ""}</div>
    <h2>Executive Summary</h2>
    <p>Smallholder rice (<em>palay</em>) and corn farmers across the Philippines lose substantial harvest income every season due to <strong>post-harvest distress selling</strong>. Lacking immediate working capital after harvest, farmers sell wet grain at peak supply troughs while middlemen capture the post-drying storage margin.</p>
    <p>While Philippine law recognizes warehouse receipts (<em>quedans</em>) as negotiable collateral under <strong>Act No. 2137</strong> and modernizes movable asset liens under <strong>Republic Act No. 11057 (PPSA)</strong>, rural banks rarely lend against cooperative paper receipts due to <strong>double-pledging fraud</strong>, unverified moisture shrinkage, and typhoon casualty risks.</p>
    <p><strong>AniChain</strong> replaces vulnerable paper <em>quedans</em> with cryptographically verifiable <strong>ERC-1155 Digital Quedans</strong> on Base:</p>
    <ul>
      <li><strong>Zero Double-Pledging:</strong> Smart contract transfer locks prevent encumbered grain tokens from being transferred, split, or re-pledged until the lender releases the lien.</li>
      <li><strong>Post-Drying Calibration:</strong> Warehouse operators record verified dry mass and moisture content (14% commercial standard) on-chain before bank Loan-to-Value (LTV) calculation.</li>
      <li><strong>Walletless Smartphone QR Verification:</strong> Physical sack tags link directly to live Base Sepolia weight, CDA cooperative ID, and PCIC insurance records without requiring a crypto wallet.</li>
      <li><strong>Calamity Impairment Flagging:</strong> Authorized PCIC adjusters flag weather-damaged lots on-chain to accelerate indemnity claims.</li>
    </ul>
    <div class="footer"><span>Verified Contract: 0x6ff69fbB5AC3bDC36aB236c3A6ae75557d95EB74</span><span>Page 3</span></div>
  </div>

  <!-- PAGE 4: REFERENCE MODULES & ARCHITECTURE -->
  <div class="page">
    <div class="topbar"><span class="topbar-left">ANICHAIN PROTOCOL LITEPAPER</span>${wordmarkB64 ? `<span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span>` : ""}</div>
    <h2>Reference Modules &amp; Protocol Architecture</h2>
    <div class="grid-2">
      <div class="card"><h4>1. Digital Quedan Issuance Engine</h4><p>Mints unique ERC-1155 receipts bound to CDA-verified warehouse operators, net mass, moisture %, and silo IDs.</p></div>
2. Collateral Lien Escrow ModuleEnforces atomic transfer locks upon lender pledge and unlocks redemption only upon verified loan repayment.
3. Walletless QR Field AuditMulti-RPC mobile verifier renders live receipt status and Blockscout audit links from physical sack QR tags.
4. PCIC Calamity & Claims ModuleAllows accredited adjusters to record typhoon/flood impairment evidence on-chain for rapid insurance settlement.


ANICHAIN HYBRID WEB2 / BASE L2 ARCHITECTURE


Field & Bank Clients
Co-op Warehouse Intake Console
Rural Bank Credit Audit Registry
Smartphone QR Sack Scanner (/verify)
Shadow Pilot Relayer Console


Base Settlement Layer
AniReceipt.sol (ERC-1155)Role-Gated State Machine
Transfer Lock GuardBlocks Pledged Token Movement
Multi-RPC Read Layerviem Fallback Indexing


Institutional Anchors
CDA Cooperative Registry IDs
Act 2137 & RA 11057 (PPSA)
PCIC Crop Insurance Policies
Halmos & Slither Proof Suite



AniChain Labs · Base Layer 2 ArchitecturePage 4
ANICHAIN PROTOCOL LITEPAPER${wordmarkB64 ? <span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span> : ""}
Solving Philippine Agricultural Credit Friction

Market Bottleneck	Farmer & Co-op Impact	AniChain Protocol Resolution
Post-Harvest Distress Sales
	Forced sale of wet palay/corn at harvest trough prices due to lack of bridge credit.	Unlocks 60–120 day inventory financing so co-ops sell into higher off-season prices.
Paper Quedan Double-Pledging
	Rural banks reject paper receipts or charge punitive risk premiums.	On-chain ERC-1155 transfer locks make simultaneous pledging mathematically impossible.
Moisture & Shrinkage Opacity
	Weight loss from ~24% wet harvest to 14% dry standard causes collateral disputes.	Explicit updatePostDryingMetrics state records audited dry collateral weight.
Typhoon & Flood Exposure
	Manual crop insurance verification delays payouts after severe weather events.	flagCalamityImpairment links PCIC policy numbers to timestamped adjuster proof.

2. Upgrade to the Full 9-Page Dimitra-Style Litepaper PDFExport to Sheets
Philippine Statutory Alignment
Act No. 2137 (Warehouse Receipts Law): Models statutory issuance, endorsement/lien encumbrance, lien satisfaction, and physical warehouse delivery.
Republic Act No. 11057 (Personal Property Security Act): Provides an immutable audit trail over movable agricultural inventory supporting LRA PPSA notice filings.
Aligned with Act No. 2137 & RA 11057Page 5
ANICHAIN PROTOCOL LITEPAPER${wordmarkB64 ? <span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span> : ""}
Smart Contract Roles & Formal Verification

AccessControl Role	Authorized Party	Permitted On-Chain Functions
DEFAULT_ADMIN_ROLE
	Protocol Registry Governance	Registers and verifies active CDA cooperative IDs (setCoopVerification).
WAREHOUSE_OPERATOR_ROLE
	Accredited Co-op Warehouseman	Mints Digital Quedans (mintReceipt) and logs post-drying weight (updatePostDryingMetrics).
RECEIPT_HOLDER / LENDER
	Depositor & Partner Rural Bank	Pledges receipt under lender lien (pledgeCollateral) and settles loan (settleLoan).
CLAIMS_AUDITOR_ROLE
	PCIC Adjuster / Independent Auditor	Records calamity damage evidence on-chain (flagCalamityImpairment).

Table 2Export to Sheets
Four-Layer Security Assurance

Slither Static AnalysisScanned across 100+ vulnerability detectors with zero findings across reentrancy and access control checks.
Halmos Symbolic ProofsMathematically proves across all symbolic states that pledged tokens cannot be transferred or double-pledged.
Foundry Stateful FuzzingRandomized exploit sequences confirm direct ERC-1155 batch/single transfers revert while encumbered.
Hardhat Lifecycle SuiteEnd-to-end integration tests validate intake, drying calibration, bank pledge, settlement, and redemption.

github.com 6
ANICHAIN PROTOCOL LITEPAPER${wordmarkB64 ? <span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span> : ""}
Digital Quedan Workflow & Ecosystem Value

Step 1 · Intake & MintingFarmer delivers grain to CDA warehouse; operator weighs lot, tests moisture, prints sack QR tag, and mints ERC-1155 receipt.
Step 2 · Drying & Bank PledgeOperator updates dry weight; co-op pledges Digital Quedan on-chain to rural bank, locking token transfers until repayment.
Step 3 · Off-Season Sale & SettlementCo-op sells dried grain at higher market prices, repays rural bank loan, and lender unlocks the on-chain collateral lien.
Step 4 · Redemption & DeliveryReceipt holder redeems the unlocked Digital Quedan to release physical sacks from warehouse storage with a complete audit trail.

Stakeholder Benefits
• Smallholder Farmers & Cooperatives: Captures off-season price appreciation without sacrificing immediate post-harvest liquidity.
• Rural & Thrift Banks: Eliminates double-pledging fraud, lowers field audit costs, and enables instant collateral verification.
• PCIC & Crop Insurers: Links policy numbers directly to physical warehouse lots with verifiable adjuster impairment records.
• Institutional Millers & Feed Processors: Sources traceable, moisture-verified domestic grain directly from accredited cooperatives.
AniChain Labs · Stakeholder Value PropositionPage 7
ANICHAIN PROTOCOL LITEPAPER${wordmarkB64 ? <span class="topbar-right"><img src="${wordmarkB64}" alt="AniChain"/></span> : ""}
Product Roadmap & Philippine Expansion (2026–2028)

Phase 01 · Live on Base SepoliaCore ERC-1155 Digital Quedan, CDA co-op verification, collateral lock, PCIC impairment flag, and walletless QR verification.
Phase 02 · Q1–Q2 2027Account-abstracted gasless logins for warehouse/bank staff and partial tranche loan releases as grain sells in batches.
Phase 03 · Q3–Q4 2027Automated PCIC weather claim triggers and farmer credit passports built from verified delivery and repayment histories.
Phase 04 · 2028 ScaleInstitutional miller bidding portal and automated payment splitting via BSP-compliant rails and regulated PHP stablecoins.

PSA-Anchored Regional Rollout

Wave & Timeline	Target Region & Hubs	2026 PSA Grain Rationale
Beachhead (Live)
	Region II · Isabela (Ilagan, Cauayan, Santiago)	#1 Q2/Q3 Palay share (25.8% in Q2) & #1 Q1 Corn (421.91K MT); high typhoon exposure.
Wave 1 (Q2–Q3 2027)
	Region III · Central Luzon (Nueva Ecija, Tarlac)	#1 national Q2 palay yield (5.94 MT/ha) and dense rural bank correspondent networks.
Wave 2 (Q4 2027–Q1 2028)
	Region X · Northern Mindanao (Bukidnon)	Record Q2 2026 corn growth (+13.7% YoY) & diversification outside Luzon typhoon belt.
Wave 3 (2028)
	Region XII & BARMM · Southern Grain Belt	21.6% combined Q3 palay share & #2 Q1 corn output (392.29K MT in BARMM).

Table 3Export to Sheets
Grounded in Philippine Statistics Authority (PSA) 2026 DataPage 8
Verifiable Agricultural Collateral Infrastructure

${wordmarkB64 ? <div class="cover-logo" style="display:inline-block; margin-bottom:20px;"><img src="${wordmarkB64}" alt="AniChain" /></div> : ""}
ANICHAIN PROTOCOL
https://ani-chain-web.vercel.app
github.com/christianlloydcasicas-lab
© 2026–2027 AniChain Labs · Built on Base
`;
fs.writeFileSync("docs/litepaper/litepaper-full.html", html);
console.log("Generated 9-page HTML template.");

import Image from "next/image";
import Link from "next/link";

const CONTRACT_ADDRESS = "0x553c4892623c2670a672C9966f0B37E3d09A7909";
const BLOCKSCOUT_URL = `https://blockscout.com{CONTRACT_ADDRESS}`;

const workflowSteps = [
  {
    step: "01",
    title: "CDA Cooperative Onboarding",
    description:
      "Accredited Isabela farmer cooperatives and bonded warehouses are registered on-chain with role-based cryptographic permissions.",
  },
  {
    step: "02",
    title: "Warehouse Intake & ERC-1155 Minting",
    description:
      "Dried yellow corn and palay harvests are weighed, moisture-tested (<=14%), and minted as unique lot-specific warehouse receipt tokens.",
  },
  {
    step: "03",
    title: "Post-Drying Shrinkage Audit",
    description:
      "Warehouse operators log verified moisture adjustments and physical sack QR tags, ensuring net weight accuracy for underwriters.",
  },
  {
    step: "04",
    title: "Non-Double-Pledgeable Bank Lien",
    description:
      "Cooperatives pledge digital receipts to partner rural banks. Smart contract locks mathematically prevent duplicate collateralization.",
  },
  {
    step: "05",
    title: "Loan Settlement or PCIC Indemnity",
    description:
      "Upon repayment, the bank releases the lien for commodity sale—or triggers transparent PCIC calamity impairment workflows if storms strike.",
  },
];

const stakeholders = [
  {
    role: "Agricultural Cooperatives",
    subtitle: "Unlock Working Capital Without Distress Selling",
    points: [
      "Use stored post-harvest grain as bank-grade collateral instead of selling at depressed harvest-season farmgate prices.",
      "Maintain transparent member-level inventory records across municipal warehouses.",
    ],
  },
  {
    role: "Rural & Thrift Banks",
    subtitle: "Eliminate Double-Pledging & Paper Quedan Fraud",
    points: [
      "Verify real-time collateral encumbrance status on Base before disbursing agricultural credit.",
      "Enforce atomic on-chain lien locks that remain active until loan settlement.",
    ],
  },
  {
    role: "Warehouse Operators",
    subtitle: "Tamper-Proof Intake & Physical QR Verification",
    points: [
      "Bind physical grain stacks to immutable digital receipts via scannable mobile QR tags.",
      "Record audited moisture readings and shrinkage adjustments with full timestamp history.",
    ],
  },
  {
    role: "Crop Insurers (PCIC)",
    subtitle: "Auditable Policy Linking & Calamity Claims",
    points: [
      "Link every tokenized grain lot directly to active Philippine Crop Insurance Corporation policy numbers.",
      "Accelerate post-typhoon loss verification through on-chain calamity impairment flags.",
    ],
  },
];

const verificationLayers = [
  {
    tool: "Slither Static Analysis",
    scope: "Full Solidity AST & Control Flow",
    result: "0 High / 0 Medium Findings",
    status: "PASSED",
  },
  {
    tool: "Halmos Symbolic Execution",
    scope: "Formal Mathematical Invariant Proofs",
    result: "Double-Pledging & Unauthorized Minting Proven Impossible",
    status: "PROVEN",
  },
  {
    tool: "Foundry Property Fuzzing",
    scope: "Stateful Lifecycle Sequences",
    result: "256+ Randomized Runs / 0 Reverts on Valid Transitions",
    status: "VERIFIED",
  },
  {
    tool: "Base Sepolia Deployment",
    scope: "Live Public Testnet Contract",
    result: "Source Code Verified on Blockscout",
    status: "LIVE",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#14261C] selection:bg-[#1B4332] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#14261C]/10 bg-[#FAF9F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B4332] font-bold text-[#E9C46A]">
              AC
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#14261C]">
                Ani Chain
              </span>
              <span className="ml-2 hidden rounded-full bg-[#1B4332]/10 px-2.5 py-0.5 text-xs font-medium text-[#1B4332] sm:inline-block">
                RWA Infrastructure
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#14261C]/80 md:flex">
            <a href="#workflow" className="hover:text-[#1B4332]">
              Proof Workflow
            </a>
            <a href="#stakeholders" className="hover:text-[#1B4332]">
              Ecosystem Modules
            </a>
            <a href="#rwa-architecture" className="hover:text-[#1B4332]">
              RWA &amp; Compliance
            </a>
            <a href="#security" className="hover:text-[#1B4332]">
              Formal Verification
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/verify"
              className="hidden rounded-lg border border-[#1B4332]/25 px-4 py-2 text-sm font-semibold text-[#1B4332] transition hover:bg-[#1B4332]/5 sm:inline-flex"
            >
              Scan QR Tag
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2D6A4F]"
            >
              Launch Registry
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#14261C]/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1B4332]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Digital Infrastructure for Philippine Grain &amp; Rural Credit
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#14261C] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Verifiable Warehouse Receipts for{" "}
              <span className="text-[#1B4332]">Bank-Grade Agribusiness.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-[#14261C]/75">
              Ani Chain transforms physical harvests stored in CDA-accredited
              warehouses into tamper-proof, non-double-pledgeable Real-World
              Asset (RWA) receipts—bridging Isabela farmer cooperatives, rural
              banks, and PCIC crop insurance on Base.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-xl bg-[#1B4332] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#2D6A4F]"
              >
                Explore Live Audit Registry
              </Link>
              <a
                href={BLOCKSCOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#14261C]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#14261C] transition hover:border-[#1B4332]"
              >
                Inspect Smart Contract ↗
              </a>
            </div>

            <div className="mt-8 flex items-center gap-6 text-xs font-medium text-[#14261C]/65">
              <span>• ERC-1155 Commodity Standard</span>
              <span>• Halmos Formally Verified</span>
              <span>• Zero Speculative Token Risk</span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#14261C]/15 bg-[#1B4332]/10 shadow-xl">
              <Image
                src="/images/hero-warehouse.png"
                alt="Audited yellow corn and palay grain warehouse in Isabela, Philippines"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14261C]/60 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/25 bg-[#14261C]/85 p-4 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#E9C46A]">
                      On-Chain Warehouse Receipt • ERC-1155
                    </p>
                    <p className="text-sm font-bold">
                      Lot #001 • Reina Mercedes Bonded Silo
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                    LIEN LOCKED
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="block text-white/60">Commodity</span>
                    <span className="font-semibold">Yellow Corn (Grade A)</span>
                  </div>
                  <div>
                    <span className="block text-white/60">Audited Net Mass</span>
                    <span className="font-semibold">12,500 kg (13.6% MC)</span>
                  </div>
                  <div>
                    <span className="block text-white/60">PCIC Policy</span>
                    <span className="font-semibold">R02-ISA-2026-8841</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#14261C]/10 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-[#1B4332]/75">
            Engineered for the “Sentro ng Agrikultura” • Cagayan Valley (Region II)
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#14261C]/10 bg-[#FAF9F5] p-5">
              <p className="text-3xl font-extrabold text-[#1B4332]">#1</p>
              <p className="mt-1 text-sm font-bold">Philippine Corn Producer</p>
              <p className="mt-1 text-xs text-[#14261C]/70">
                Isabela anchors national yellow corn output and post-harvest milling capacity.
              </p>
            </div>
            <div className="rounded-xl border border-[#14261C]/10 bg-[#FAF9F5] p-5">
              <p className="text-3xl font-extrabold text-[#1B4332]">224%</p>
              <p className="mt-1 text-sm font-bold">Provincial Rice Sufficiency</p>
              <p className="mt-1 text-xs text-[#14261C]/70">
                Supplying staple palay surpluses across Northern Luzon and Metro Manila.
              </p>
            </div>
            <div className="rounded-xl border border-[#14261C]/10 bg-[#FAF9F5] p-5">
              <p className="text-3xl font-extrabold text-[#1B4332]">₱218.9B</p>
              <p className="mt-1 text-sm font-bold">Provincial GDP Scale</p>
              <p className="mt-1 text-xs text-[#14261C]/70">
                Largest economic contributor in Region II with 190+ local banking branches.
              </p>
            </div>
            <div className="rounded-xl border border-[#14261C]/10 bg-[#FAF9F5] p-5">
              <p className="text-3xl font-extrabold text-[#1B4332]">100%</p>
              <p className="mt-1 text-sm font-bold">Collateral Exclusivity</p>
              <p className="mt-1 text-xs text-[#14261C]/70">
                Cryptographic lien locks eliminate duplicate paper receipt pledging.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="border-b border-[#14261C]/10 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1B4332]">
              Operational Lifecycle
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From Harvest Intake to Underwritten Liquidity in Five Steps
            </h2>
            <p className="mt-4 text-base text-[#14261C]/75">
              Every state transition is recorded on <code>AniReceipt.sol</code> with strict
              role separation between warehouse operators, lenders, and auditors.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 rounded-xl border border-[#14261C]/10 bg-white p-5 shadow-2xs transition hover:border-[#1B4332]/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B4332] text-sm font-bold text-[#E9C46A]">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#14261C]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#14261C]/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#14261C]/15 bg-white shadow-lg">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/workflow-inspection.png"
                    alt="Warehouse inspector scanning QR tag and testing grain moisture"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                    Physical-to-Digital Oracle Bridge
                  </span>
                  <h3 className="mt-1 text-lg font-bold">
                    Field-Verified Quality &amp; QR Sack Tagging
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#14261C]/75">
                    Field officers can verify any sack tag offline or online via mobile
                    QR scan—confirming exact dry tonnage, warehouse custody, and whether a
                    rural bank holds an active lien.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stakeholders" className="border-b border-[#14261C]/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1B4332]">
              Role-Based Access Control
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Purpose-Built Infrastructure for Every Value-Chain Participant
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {stakeholders.map((s) => (
              <div
                key={s.role}
                className="rounded-2xl border border-[#14261C]/10 bg-[#FAF9F5] p-7"
              >
                <span className="inline-block rounded-md bg-[#1B4332]/10 px-3 py-1 text-xs font-bold text-[#1B4332]">
                  {s.role}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#14261C]">{s.subtitle}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#14261C]/80">
                  {s.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B4332]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="rwa-architecture" className="border-b border-[#14261C]/10 bg-[#1B4332] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E9C46A]">
              Real-World Asset Architecture
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Commodity-Backed RWA by Design—Built for Regulated Finance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Ani Chain treats blockchain as an institutional clearing and audit layer
              rather than a speculative token market. Every receipt corresponds to physical,
              insured grain in accredited storage.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-[#E9C46A]">
                1:1 Physical Collateralization
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Each ERC-1155 token ID tracks an audited physical lot of yellow corn or
                palay, complete with dry weight, moisture grade, and custodian ID.
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-[#E9C46A]">
                PHP &amp; Stablecoin Settlement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                No volatile native token exposure. Cooperatives and rural banks settle
                credit facilities directly in Philippine Pesos or regulated stablecoins.
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-[#E9C46A]">
                Statutory &amp; Policy Alignment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Designed around the Warehouse Receipts Law (Act No. 2137), CDA cooperative
                governance, and PCIC agricultural insurance workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="security" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1B4332]">
                Mathematical &amp; Audit Assurance
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
                4-Layer Smart Contract Verification Pipeline
              </h2>
            </div>
            <a
              href={BLOCKSCOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#1B4332] underline underline-offset-4"
            >
              Contract: {CONTRACT_ADDRESS.slice(0, 8)}...{CONTRACT_ADDRESS.slice(-6)} ↗
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#14261C]/15 bg-white shadow-xs">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#14261C]/10 bg-[#FAF9F5] text-xs font-bold uppercase text-[#14261C]/70">
                <tr>
                  <th className="px-6 py-4">Verification Layer</th>
                  <th className="px-6 py-4">Audit Scope</th>
                  <th className="px-6 py-4">Outcome</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#14261C]/10">
                {verificationLayers.map((layer) => (
                  <tr key={layer.tool}>
                    <td className="px-6 py-4 font-bold text-[#14261C]">{layer.tool}</td>
                    <td className="px-6 py-4 text-[#14261C]/75">{layer.scope}</td>
                    <td className="px-6 py-4 text-[#14261C]/85">{layer.result}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                        {layer.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#14261C]/10 bg-white py-10 text-sm text-[#14261C]/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p className="font-semibold text-[#14261C]">
            Ani Chain Protocol • Agricultural RWA Infrastructure for the Philippines
          </p>
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="hover:text-[#1B4332]">
              Audit Registry
            </Link>
            <Link href="/verify" className="hover:text-[#1B4332]">
              QR Verifier
            </Link>
            <a
              href={BLOCKSCOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1B4332]"
            >
              Base Sepolia Explorer
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

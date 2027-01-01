export type DocTab = "brief" | "loi" | "consent";

export const PILOT_DOCS: Record<DocTab, { tabLabel: string; title: string; subtitle: string; body: string }> = {
  brief: {
    tabLabel: "1. Bank Credit Brief",
    title: "RURAL BANK CREDIT COMMITTEE BRIEF — ANI CHAIN",
    subtitle: "Act No. 2137 & RA 11057 Collateral Verification Summary",
    body: `EXECUTIVE SUMMARY
Rural banks hesitate to scale inventory-backed crop loans because paper warehouse receipts (quedans) are difficult to verify remotely, vulnerable to silent double-pledging, and slow to audit after typhoons. Ani Chain solves these operational risks without altering the Bank's existing legal documentation. Every stored grain lot receives a tamper-proof Digital Twin linked 1-to-1 to its physical Act No. 2137 Paper Quedan, giving credit officers instant mobile QR verification before loan disbursement.

1. STATUTORY ALIGNMENT (ZERO DISRUPTION TO BANK LEGAL PERFECTION)
• Philippine Warehouse Receipts Law (Act No. 2137): Mirrors mandatory terms of the physical quedan—consecutive Paper Quedan number (paperQuedanNo), warehouse location, net dry weight, moisture (<=14%), and prior cooperative drying/storage charges (warehouseLienPhp under Sec. 2h).
• Personal Property Security Act (RA 11057): The Bank perfects its security interest through physical quedan indorsement/assignment and Personal Property Security Registry (PPSR) filing, while Ani Chain mirrors that encumbrance on-chain (PLEDGED) to prevent duplicate financing.
• Data Privacy Act (RA 10173): Zero farmer names, addresses, or PII are written to the public ledger.

2. FOUR BUILT-IN COLLATERAL SAFEGUARDS
• Double-Pledge Lock: Once locked as PLEDGED, the receipt cannot be re-pledged or redeemed until Bank release clearance.
• Upfront Warehouseman Lien Disclosure: Prior drying/storage fees (PHP) appear directly on the tag so the Bank computes true net collateral value.
• Spoilage vs. Calamity Proof: Enforces post-drying moisture logging (<=14%) and links active PCIC policy numbers.
• Dual-Key Release: Requires written Bank clearance + physical quedan surrender/cancellation (Sec. 8) + on-chain REDEEMED burn.

3. LIVE TESTNET DEMO (BASE SEPOLIA)
• Registry & Inspector: https://vercel.app
• Mobile QR Verifier: https://vercel.app
• ERC-1155 Contract: 0x6ff69fbB5AC3bDC36aB236c3A6ae75557d95EB74`,
  },
  loi: {
    tabLabel: "2. Pilot LOI",
    title: "LETTER OF INTENT — ANI CHAIN DIGITAL WAREHOUSE RECEIPT PILOT",
    subtitle: "Tripartite Cooperative, Partner Rural Bank & Technology Provider Framework",
    body: `DATE: _________________________, 2026
PARTIES:
1. [Lead Developer Full Legal Name], acting on behalf of Ani Chain Labs ("Technology Provider")
2. [Name of Agricultural Cooperative] ("Cooperative"), CDA Reg. No. _____________________
3. [Name of Rural Bank / Lending Institution] ("Partner Lender")

SECTION 1. PURPOSE & PILOT SCOPE
The Parties enter into this non-binding Letter of Intent ("LOI") to evaluate Ani Chain across a controlled pilot cohort of [50 to 100 metric tons] of dried yellow corn, white corn, or palay rice stored at the Cooperative's warehouse over a [60-to-90-day] evaluation period at zero software licensing fee.

SECTION 2. DUAL-INSTRUMENT LEGAL FRAMEWORK & COLLATERAL PERFECTION (ACT NO. 2137 & RA 11057)
Each digital warehouse receipt token issued on Ani Chain ("Digital Twin") operates strictly as a verifiable electronic audit and lien-tracking mirror of an underlying physical warehouse receipt issued under Act No. 2137 ("Paper Quedan"), and does not independently supersede statutory paper negotiation or delivery requirements:
• 1-to-1 Instrument Linkage: Records consecutive Paper Quedan number (paperQuedanNo), prior warehouseman charges (warehouseLienPhp), net dry weight, moisture (<=14%), and PCIC policy number.
• Security Interest Perfection (RA 11057): Perfected via physical indorsement/delivery or assignment of the Paper Quedan plus a signed Security Agreement and PPSR notice registration, mirrored on-chain as PLEDGED.
• Dual-Key Release & Cancellation: Grain release requires (a) written Partner Lender clearance, (b) physical Paper Quedan surrender and cancellation under Act No. 2137 Sec. 8, and (c) execution of the on-chain REDEEMED burn transaction.

SECTION 3. DATA PRIVACY (RA 10173) & NON-BINDING EFFECT
All Parties shall comply with Republic Act No. 10173 and ensure no farmer PII is published on a public blockchain. Except for Section 3, this LOI is non-binding until definitive agreements are executed.

CONFORME:
___________________________    ___________________________    ___________________________
[Full Legal Name], Ani Chain Labs   Cooperative General Manager    Partner Bank Credit Officer`,
  },
  consent: {
    tabLabel: "3. Farmer Consent (EN/TL)",
    title: "PAHINTULOT NG MAGSASAKA AT DATA PRIVACY WAIVER (RA 10173)",
    subtitle: "Bilingual Farmer Authorization & Data Privacy Consent Form",
    body: `Pangalan ng Magsasaka / Farmer Name: ________________________________________
Numero ng Paper Quedan (Act No. 2137): QDN-2026-________
Polisa ng PCIC / PCIC Policy No.: __________________________
Uri ng Ani / Commodity: [ ] Yellow Corn   [ ] White Corn   [ ] Palay Rice
Netong Timbang / Net Weight: ________ kg  |  Moisture: _____%  |  Prior Lien: PHP _________

1. PAHINTULOT SA PAG-ISYU AT PAG-LOCK NG DIGITAL RECORD (AUTHORIZATION)
Pinahihintulutan ko ang Kooperatiba na itala ang detalye ng aking nakaimbak na ani (timbang, moisture, Paper Quedan No., at PCIC policy) sa Ani Chain Digital Registry bilang katuwang na digital record (Digital Twin) ng aking pisikal na quedan sa ilalim ng Act No. 2137. Kung gagamitin ko ito bilang kolateral sa Bangko, pinahihintulutan ko ang pag-lock nito bilang PLEDGED at ang pag-release (REDEEMED) lamang kapag nabayaran na nang buo ang utang at naibalik ang pisikal na quedan. Hindi ako kailangan ng crypto wallet at walang bayad sa akin ang paggamit nito.

(English Summary: I authorize the Cooperative to record my lot weight, moisture, Paper Quedan No., and PCIC policy on Ani Chain as a Digital Twin of my Act No. 2137 receipt, to lock it as PLEDGED upon loan approval, and to release it only upon full repayment and surrender of my Paper Quedan. No crypto wallet or fee is required.)

2. PROTEKSYON SA PERSONAL NA IMPORMASYON (REPUBLIC ACT NO. 10173)
Alinsunod sa Data Privacy Act of 2012 (RA 10173), hindi ipo-post sa pampublikong blockchain ang aking pangalan, tirahan, o pribadong impormasyon. Tanging ang hindi-personal na datos ng bulto ng ani ang makikita sa QR verification tag.

Lagda o Thumbmark ng Magsasaka: _______________________   Petsa: _______________
Pinatunayan ni (Warehouse Custodian): ___________________________________________`,
  },
};

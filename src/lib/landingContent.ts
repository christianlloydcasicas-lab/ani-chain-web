export type Lang = "en" | "tl";

export const LANDING_COPY = {
  en: {
    demoBanner:
      "TESTNET PROTOTYPE · Deployed on Base Sepolia using sample cooperative & PCIC data for pilot evaluation.",
    heroTag: "AgriTech · Digital Warehouse Receipts · Base Sepolia Demo",
    heroTitleLead: "Warehouse receipts lenders can ",
    heroTitleEm: "verify",
    heroSubtitle:
      "Ani Chain turns a farmer's stored harvest into a tamper-proof digital receipt — so cooperatives can prove what is in the warehouse, lenders can verify loan collateral, and insurers can audit calamity claims.",
    ctaPrimary: "Explore sample registry →",
    ctaSecondary: "See the 5-step flow",
    stat1Label: "Sample receipts",
    stat2Value: "12,350 kg",
    stat2Label: "Active tokenized (14,850 kg cumulative incl. 2,500 kg redeemed)",
    stat3Value: "Base Sepolia",
    stat3Label: "Testnet deployment",
    sampleBadge: "SAMPLE DATA",
    gapTag: "The gap",
    gapTitle: "Harvest is real. Paper collateral is hard to verify.",
    gapDesc:
      "Filipino farmers store grain in cooperative warehouses, yet paper receipts are slow to audit, easy to duplicate, and hard for lenders to check for prior liens.",
    gaps: [
      {
        num: "01 / PAPER",
        title: "Receipts are hard to verify remotely",
        desc: "Paper receipts cannot be checked in real time for net weight, moisture, or whether the same grain lot was already pledged elsewhere.",
      },
      {
        num: "02 / CREDIT",
        title: "Stored grain sits idle as collateral",
        desc: "Without a shared lien record, cooperatives struggle to unlock formal crop loans while farmers wait for fair market prices.",
      },
      {
        num: "03 / CALAMITY",
        title: "Typhoons erase paper records",
        desc: "When flooding hits a warehouse, establishing pre-calamity inventory and PCIC policy coverage delays insurance payouts.",
      },
    ],
    flowTag: "How it works",
    flowTitle: "One digital receipt, five clear steps.",
    flowDesc:
      "A single unified workflow from warehouse weigh-in to loan collateral lock, settlement, and grain release.",
    stages: [
      {
        label: "1. Deposit",
        signer: "Farmer + Warehouse Weigh-In",
        title: "Deliver and weigh the harvest",
        desc: "The farmer delivers dried palay or corn to an accredited cooperative warehouse. Net weight, moisture (<=14%), and PCIC policy number are recorded.",
      },
      {
        label: "2. Issue",
        signer: "Signed on-chain by WAREHOUSE_OPERATOR",
        title: "Issue the digital receipt & QR tag",
        desc: "The warehouse operator issues a tamper-proof digital receipt and prints a QR sack tag linking physical grain to its public verification record.",
      },
      {
        label: "3. Pledge",
        signer: "Signed by WAREHOUSE_OPERATOR upon Farmer & Lender consent",
        title: "Use as loan collateral",
        desc: "With signed loan consent from the farmer and lender, the operator locks the receipt on-chain so the same lot cannot be pledged twice.",
      },
      {
        label: "4. Settle",
        signer: "Off-chain loan repayment verified by Lender",
        title: "Repay and clear the loan",
        desc: "The borrower repays principal and interest to the lender, who issues written release authorization to clear the collateral lien.",
      },
      {
        label: "5. Redeem",
        signer: "Signed on-chain by WAREHOUSE_OPERATOR",
        title: "Close receipt & release grain",
        desc: "Upon lender release authorization, the operator closes (burns) the digital receipt on-chain and releases the physical grain to the farmer.",
      },
    ],
    rolesTag: "Access control & signing",
    rolesTitle: "Who signs each step on-chain.",
    rolesDesc:
      "Farmers and lenders do not need crypto wallets. Only accredited contract roles sign transactions after documented off-chain consent.",
    roles: {
      admin: {
        title: "System Verifier",
        sub: "Accredits cooperatives",
        desc: "The federation or system verifier. Admins accredit legitimate cooperatives and assign warehouse operator and auditor permissions.",
        actions: [
          { t: "Accredit a cooperative", d: "Approve a registered cooperative ID (e.g., sample CDA-ISABELA-001) before any receipts can be issued." },
          { t: "Assign operator & auditor keys", d: "Grant on-chain signing permissions only to verified warehouse custodians and independent auditors." },
          { t: "Revoke compromised keys", d: "Remove permissions immediately if a warehouse or auditor key is rotated or revoked." },
        ],
      },
      operator: {
        title: "Warehouse Custodian",
        sub: "Issues, locks & closes receipts",
        desc: "The cooperative warehouse holding physical grain. Holds WAREHOUSE_OPERATOR_ROLE and signs receipt lifecycle updates on-chain.",
        actions: [
          { t: "Issue digital receipt & QR tag", d: "Record commodity, net weight, moisture, and PCIC policy number, then print the QR Warehouse Lot Tag." },
          { t: "Lock collateral upon loan consent", d: "Execute the on-chain pledge lock once the farmer and lending bank sign the loan agreement." },
          { t: "Close receipt upon settlement", d: "Burn the digital receipt and release grain after receiving written loan payoff confirmation from the lender." },
        ],
      },
      farmerLender: {
        title: "Farmer & Rural Bank",
        sub: "Zero wallet required",
        desc: "The two parties to the loan. Neither needs to manage crypto keys—they authorize collateral locks and releases through standard signed loan documents.",
        actions: [
          { t: "Farmer deposits & authorizes pledge", d: "Signs the cooperative intake slip and loan collateral consent; pays ₱0 platform fees." },
          { t: "Lender scans QR & approves loan", d: "Verifies weight, moisture, PCIC cover, and lien status via mobile browser before disbursing funds." },
          { t: "Lender issues release clearance", d: "Confirms full loan repayment so the warehouse operator can unlock and close the receipt." },
        ],
      },
      auditor: {
        title: "PCIC & Field Auditor",
        sub: "Flags calamity or storage damage",
        desc: "The independent inspector (e.g., PCIC adjuster or third-party surveyor) authorized to record physical damage on-chain.",
        actions: [
          { t: "Flag calamity or spoilage impairment", d: "Mark an affected lot as IMPAIRED with timestamped evidence for typhoon flooding, fire, or storage loss." },
          { t: "Preserve insurer & lender trail", d: "Lock pre-calamity weight and PCIC policy records so claims can be audited without dispute." },
          { t: "Verify warehouse stock", d: "Cross-check physical sack tags against on-chain lot balances." },
        ],
      },
    },
    registryTag: "Testnet Registry",
    registryTitle: "Inspect sample warehouse receipts.",
    registryDesc:
      "Filter by status, click any sample row on Base Sepolia, and inspect or scan the printable Warehouse Lot Tag.",
    techTag: "Technical specification",
    techTitle: "Smart contract & audit trail.",
    techDesc:
      "For developers, bank IT auditors, and regulators: Ani Chain uses a permissioned ERC-1155 registry on Base Sepolia.",
    techParamsTitle: "Contract Parameters",
    techNetLabel: "Network",
    techStdLabel: "Token Standard",
    techRolesLabel: "On-Chain Roles",
    techStatesLabel: "Receipt States",
    techGuaranteesTitle: "On-Chain Guarantees",
    techGuarantees: [
      "Each digital receipt is a unique token ID linked to one physical grain lot.",
      "Weight, moisture, cooperative ID, and PCIC policy are recorded at issuance.",
      "Locking collateral (PLEDGED) prevents silent double-pledging across lenders.",
      "WAREHOUSE_OPERATOR signs state transitions after documented farmer/lender consent.",
      "AUDITOR_ROLE records calamity or storage impairment with immutable timestamps.",
      "Redemption burns the token on-chain while preserving its historical audit log.",
    ],
    faqTag: "Legal Status & FAQ",
    faqTitle: "Legal framework & common questions.",
    faqs: [
      {
        q: "Does an Ani Chain token replace a paper warehouse receipt under Act No. 2137?",
        a: "No. By itself, the digital token does not replace a statutory negotiable or non-negotiable warehouse receipt under the Philippine Warehouse Receipts Law (Act No. 2137). Instead, Ani Chain acts as a tamper-proof digital twin and real-time lien registry alongside the physical warehouse receipt and the lender's signed pledge or chattel security agreement.",
      },
      {
        q: "Is this live on mainnet or a testnet prototype?",
        a: "This site is a testnet prototype deployed on Base Sepolia using sample cooperative (CDA-ISABELA-001) and sample PCIC policy numbers to demonstrate the full digital receipt, QR verification, collateral lock, and calamity audit workflow.",
      },
      {
        q: "Do farmers or rural bank officers need a crypto wallet?",
        a: "No. Any bank officer or farmer can scan the QR Warehouse Lot Tag using a normal phone browser to inspect receipt details. Only accredited warehouse operators and auditors sign on-chain updates after documented farmer and lender consent.",
      },
      {
        q: "Why does the summary show 12,350 kg active vs. 14,850 kg cumulative?",
        a: "Four sample lots totaling 14,850 kg were recorded in the test contract, and one 2,500 kg lot has already been redeemed (closed), leaving 12,350 kg currently active in storage.",
      },
      {
        q: "What happens if a typhoon or storage issue damages the grain?",
        a: "An independent auditor holding AUDITOR_ROLE flags the receipt as IMPAIRED with the documented cause, preserving the pre-damage weight, moisture, and PCIC insurance reference for claims settlement.",
      },
    ],
  },
  tl: {
    demoBanner:
      "TESTNET PROTOTYPE · Nasa Base Sepolia test network gamit ang sample data ng kooperatiba at PCIC para sa pilot evaluation.",
    heroTag: "AgriTech · Digital Warehouse Receipts · Base Sepolia Demo",
    heroTitleLead: "Resibo ng bodega na madaling ",
    heroTitleEm: "ma-verify ng nagpapautang",
    heroSubtitle:
      "Ginagawang tamper-proof digital receipt ng Ani Chain ang nakaimbak na ani ng magsasaka — upang mapatunayan ng kooperatiba ang laman ng bodega, ma-verify ng bangko ang kolateral, at masuri ng insurer ang pinsala ng kalamidad.",
    ctaPrimary: "Tingnan ang sample registry →",
    ctaSecondary: "Tingnan ang 5 hakbang",
    stat1Label: "Sample na resibo",
    stat2Value: "12,350 kg",
    stat2Label: "Aktibong nakaimbak (14,850 kg kabuuan kasama ang 2,500 kg na na-redeem)",
    stat3Value: "Base Sepolia",
    stat3Label: "Testnet deployment",
    sampleBadge: "SAMPLE DATA",
    gapTag: "Ang problema",
    gapTitle: "Totoo ang ani. Mahirap patunayan ang papel na resibo.",
    gapDesc:
      "Nag-iimbak ng palay at mais ang mga magsasaka sa bodega ng kooperatiba, ngunit ang papel na resibo ay matagal i-verify at mahirap gamiting kolateral sa bangko.",
    gaps: [
      {
        num: "01 / PAPEL",
        title: "Mahirap i-verify ang papel na resibo",
        desc: "Hindi agad makumpirma ng bangko ang timbang, moisture, o kung naisanla na sa iba ang parehong bulto ng ani.",
      },
      {
        num: "02 / PAUTANG",
        title: "Hindi magamit na kolateral ang nakaimbak na ani",
        desc: "Dahil walang malinaw na record ng sanla, napipilitang umutang sa mataas na interes ang magsasaka habang naghihintay ng tamang presyo.",
      },
      {
        num: "03 / KALAMIDAD",
        title: "Nabubura ng bagyo ang talaan",
        desc: "Kapag binaha ang bodega, nagtatagal ang PCIC insurance claim dahil walang permanenteng record ng dami ng nakaimbak bago ang bagyo.",
      },
    ],
    flowTag: "Paano ito gumagana",
    flowTitle: "Isang digital na resibo, limang malinaw na hakbang.",
    flowDesc:
      "Mula sa pagtimbang sa bodega hanggang sa pagsanla, pagbabayad ng utang, at paglabas ng ani.",
    stages: [
      {
        label: "1. Deposito",
        signer: "Magsasaka + Timbangan ng Bodega",
        title: "Ihatid at timbangin ang ani",
        desc: "Dadalhin ng magsasaka ang tuyong palay o mais sa bodega ng kooperatiba. Itatala ang timbang, moisture (<=14%), at PCIC policy number.",
      },
      {
        label: "2. Isyu",
        signer: "Pinipirmahan on-chain ng WAREHOUSE_OPERATOR",
        title: "Mag-isyu ng digital receipt at QR tag",
        desc: "Gagawa ang warehouse operator ng digital receipt at magpi-print ng QR sack tag na ikakabit sa sako para sa mabilis na inspeksyon.",
      },
      {
        label: "3. Sanla",
        signer: "WAREHOUSE_OPERATOR (may pahintulot ng Magsasaka at Bangko)",
        title: "Gamitin bilang kolateral sa utang",
        desc: "Kapag pirmado na ang kasunduan sa utang, ila-lock ang resibo on-chain upang hindi na maisanla ulit sa ibang nagpapautang.",
      },
      {
        label: "4. Bayad",
        signer: "Pagbabayad na kinukumpirma ng Bangko",
        title: "Bayaran ang utang",
        desc: "Kapag nabayaran na ang utang, magbibigay ang bangko ng written release clearance para alisin ang lock sa kolateral.",
      },
      {
        label: "5. Tubos",
        signer: "Pinipirmahan on-chain ng WAREHOUSE_OPERATOR",
        title: "Isara ang resibo at ilabas ang ani",
        desc: "Isasara (burn) ang digital receipt at ibabalik ang pisikal na ani sa magsasaka nang may kumpletong audit trail.",
      },
    ],
    rolesTag: "Mga tungkulin at pirma",
    rolesTitle: "Sino ang pumipirma sa bawat hakbang.",
    rolesDesc:
      "Hindi kailangan ng crypto wallet ng magsasaka o bangko. Ang mga awtorisadong operator at auditor lamang ang nagtatala on-chain matapos ang pirmadong pahintulot.",
    roles: {
      admin: {
        title: "System Verifier",
        sub: "Nag-aapruba ng kooperatiba",
        desc: "Tagapagpatunay ng mga lehitimong kooperatiba at tagapagtalaga ng opisyal na warehouse operator at auditor.",
        actions: [
          { t: "Mag-apruba ng kooperatiba", d: "I-verify ang rehistradong kooperatiba (hal. sample CDA-ISABELA-001) bago makapag-isyu ng resibo." },
          { t: "Magtalaga ng operator at auditor", d: "Ibigay ang access sa mga awtorisadong bodega at tagasuri lamang." },
          { t: "Mag-alis ng access", d: "Bawiin ang pahintulot kung nagpalit ng tauhan o hindi na aktibo ang bodega." },
        ],
      },
      operator: {
        title: "Warehouse Custodian",
        sub: "Nag-iisyu, nagla-lock at nagsasara ng resibo",
        desc: "Ang kooperatibang may hawak ng pisikal na ani. Siya ang pumipirma sa mga pagbabago ng estado ng resibo on-chain.",
        actions: [
          { t: "Mag-isyu ng resibo at QR tag", d: "Itala ang timbang, moisture, at PCIC policy, at i-print ang QR Warehouse Lot Tag." },
          { t: "I-lock ang kolateral", d: "I-lock ang resibo kapag nagkasundo na sa pautang ang magsasaka at bangko." },
          { t: "Isara ang resibo", d: "Ilabas ang ani matapos kumpirmahin ng bangko na bayad na ang utang." },
        ],
      },
      farmerLender: {
        title: "Magsasaka at Rural Bank",
        sub: "Hindi kailangan ng wallet",
        desc: "Ang nagpapautang at umuutang. Hindi nila kailangan ng crypto wallet—gumagamit sila ng karaniwang pirmadong kontrata ng pautang.",
        actions: [
          { t: "Deposito at pahintulot ng magsasaka", d: "Pumipirma sa intake slip at loan consent; ₱0 ang bayad ng magsasaka." },
          { t: "Pag-scan ng QR ng bangko", d: "Sinusuri ang timbang, moisture, PCIC cover, at status ng sanla gamit ang cellphone." },
          { t: "Release clearance ng bangko", d: "Nagbibigay ng abiso kapag bayad na ang utang upang mailabas ang ani." },
        ],
      },
      auditor: {
        title: "PCIC & Field Auditor",
        sub: "Nagtatala ng pinsala ng bagyo o pagkasira",
        desc: "Independenteng tagasuri (hal. PCIC adjuster) na nagtatala ng pinsala sa nakaimbak na ani.",
        actions: [
          { t: "Markahan ang napinsalang ani", d: "Itala ang IMPAIRED status at dahilan (baha, sunog, o pagkasira) para sa insurance claim." },
          { t: "Pangalagaan ang ebidensya", d: "Mananatili ang record ng timbang at PCIC policy bago ang kalamidad." },
          { t: "Suriin ang pisikal na bodega", d: "Itugma ang QR sack tags sa nakatalang dami ng ani." },
        ],
      },
    },
    registryTag: "Testnet Registry",
    registryTitle: "Suriin ang mga sample na resibo ng bodega.",
    registryDesc:
      "I-filter ayon sa status, i-click ang alinmang sample row sa Base Sepolia, at tingnan o i-scan ang napi-print na Warehouse Lot Tag.",
    techTag: "Teknikal na detalye",
    techTitle: "Smart contract at audit trail.",
    techDesc:
      "Para sa mga developer, bank IT auditor, at regulator: gumagamit ang Ani Chain ng permissioned ERC-1155 registry sa Base Sepolia.",
    techParamsTitle: "Mga Parameter ng Kontrata",
    techNetLabel: "Network",
    techStdLabel: "Pamantayan ng Token",
    techRolesLabel: "Mga Papel On-Chain",
    techStatesLabel: "Mga Estado ng Resibo",
    techGuaranteesTitle: "Mga Garantiya On-Chain",
    techGuarantees: [
      "Bawat digital receipt ay may natatanging token ID na nakatali sa isang pisikal na bulto ng ani.",
      "Itinatala ang timbang, moisture, cooperative ID, at PCIC policy sa oras ng pag-isyu.",
      "Pinipigilan ng pag-lock sa kolateral (PLEDGED) ang dobleng pagsanla sa ibang nagpapautang.",
      "WAREHOUSE_OPERATOR ang pumipirma sa pagbabago ng estado matapos ang dokumentadong pahintulot ng magsasaka at bangko.",
      "AUDITOR_ROLE ang nagtatala ng pinsala ng bagyo o pagkasira nang may permanenteng timestamp.",
      "Sinusunog (burn) ang token kapag tinubos na ang ani habang nananatili ang kumpletong kasaysayan nito.",
    ],
    faqTag: "Legal na Estado at FAQ",
    faqTitle: "Legal na balangkas at mga karaniwang tanong.",
    faqs: [
      {
        q: "Pinapalitan ba ng Ani Chain token ang papel na warehouse receipt sa ilalim ng Act No. 2137?",
        a: "Hindi. Hindi nito pinapalitan nang mag-isa ang papel na warehouse receipt sa ilalim ng Philippine Warehouse Receipts Law (Act No. 2137). Nagsisilbi itong digital twin at lien registry katabi ng opisyal na papel na quedan at kasunduan sa sanla ng bangko.",
      },
      {
        q: "Live na ba ito sa mainnet o testnet prototype pa lang?",
        a: "Ito ay isang testnet prototype sa Base Sepolia gamit ang sample data (CDA-ISABELA-001 at sample PCIC policy numbers) upang ipakita ang daloy ng digital receipt, QR verification, at audit trail.",
      },
      {
        q: "Kailangan ba ng magsasaka o bangko ng crypto wallet?",
        a: "Hindi. Kahit sinong opisyal ng bangko o magsasaka ay maaaring mag-scan ng QR tag gamit ang karaniwang browser sa cellphone.",
      },
      {
        q: "Bakit 12,350 kg ang aktibo kumpara sa 14,850 kg na kabuuan?",
        a: "May 4 na sample lots na may kabuuang 14,850 kg ang naitala sa test contract, at 1 lot (2,500 kg) ang na-redeem na, kaya 12,350 kg ang aktibong nakaimbak.",
      },
      {
        q: "Ano ang mangyayari kapag napinsala ng bagyo ang nakaimbak na ani?",
        a: "Minamarkahan ng auditor (AUDITOR_ROLE) ang resibo bilang IMPAIRED kasama ang dahilan upang mapanatili ang talaan para sa PCIC claim at bangko.",
      },
    ],
  },
};

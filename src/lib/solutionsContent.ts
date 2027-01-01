export const SOLUTIONS_TL = {
  badge: "AniChain Para sa Bawat Kalahok",
  heroLead: "Binuo para sa ",
  heroEm: "mga Kooperatiba, Rural Bank at Tagasuri",
  heroDesc:
    "Bawat kalahok sa Philippine grain value chain ay gumagamit ng iisang hindi madadayaang digital warehouse receipt—na may angkop na kontrol para sa kanilang kasalukuyang operasyon.",
  coopsTag: "01 · Mga Kooperatiba at Magsasaka",
  coopsTitle: "Gawing Handang Kolateral sa Bangko ang Inaning Butil Nang Walang Kumplikasyon ng Crypto",
  coopsDesc:
    "Hindi kailangan ng magsasaka ng crypto wallet, seed phrase, o gas fees. Isang beses lang itatala ng kawani ng kooperatiba ang timbang at moisture reading upang makabuo ng instant digital quedan at maiimprentang QR sack tag.",
  coopsBullets: [
    "Mobile-friendly na pagtatala ng timbang at halumigmig (13%–14%)",
    "Maiimprentang QR lot tags para sa mga salansan ng sako sa bodega",
    "Mas mabilis na pag-apruba ng puhunang pautang sa partner na rural bank",
  ],
  coopsCardTag: "BUOD NG DALOY SA KOOPERATIBA",
  coopsCardTitle: "Mula Scale Ticket Patungong QR Lot Tag sa Loob ng 60 Segundo",
  coopsCardDesc:
    "Iniuugnay ng bawat na-mint na resibo ang cooperative ID, uri ng ani (Yellow Corn, White Corn, Palay), netong timbang, at PCIC policy number sa iisang beripikadong rekord.",
  coopsCardCta: "Subukan ang Warehouse Minting sa Console →",
  banksTag: "02 · Mga Rural Bank at Nagpapautang",
  banksTitle: "I-verify ang Katotohanan ng Kolateral at Prayoridad ng Sangla sa Loob ng Ilang Segundo",
  banksDesc:
    "Alisin ang matagal na pagtawag sa malalayong bodega at iwasan ang dobleng pagsasangla sa iba't ibang bangko. I-scan lang ng loan officer ang QR tag o ilagay ang receipt ID upang suriin ang live na kolateral bago maglabas ng pautang.",
  banksBullets: [
    "Agarang kumpirmasyon na MINTED at walang ibang sangla ang resibo",
    "Eksklusibong lock ng bangko (PLEDGED) alinsunod sa RA 11057",
    "Direktang beripikasyon ng aktibong numero ng polisa sa PCIC",
  ],
  banksCardTag: "PROTEKSYON SA PANGANIB NG PAUTANG",
  banksCardTitle: "Cryptographic Lien Lock (PLEDGED State)",
  banksCardDesc:
    "Kapag ni-lock ng rural bank ang resibo bilang kolateral, hinaharang ng smart contract ang anumang pangalawang sangla o paglabas ng ani hanggang sa pormal na palayain ng bangko ang lien matapos mabayaran ang utang.",
  banksCardCta: "Buksan ang Pampublikong Quedan Verifier →",
  auditorsTag: "03 · PCIC at mga Field Auditor",
  auditorsTitle: "Hindi Nababagong Patunay ng Imbentaryo Bago ang Kalamidad at Tala ng Pinsala",
  auditorsDesc:
    "Kapag tumama ang bagyo o baha sa mga bodega sa Cagayan Valley o Visayas, kailangan ng mga adjuster ng malinaw na patunay sa dami ng nakaimbak na butil bago ang sakuna. Nilalagyan ng AniChain ng timestamp ang bawat deposito at pinahihintulutan ang mga auditor na magtala ng pinsala (IMPAIRED).",
  auditorsBullets: [
    "May timestamp na talaan ng deposito bago ang bagyo na nakaugnay sa PCIC policy ID",
    "Nakalaang AUDITOR_ROLE para sa malinaw na pagmamarka ng pinsala mula sa kalamidad",
    "Real-time na pagsubaybay para sa kooperatiba at nagpapautang na bangko",
  ],
  auditorsCardTag: "TELEMETRY NG AUDIT AT CLAIMS",
  auditorsCardTitle: "Beripikadong Chain of Custody",
  auditorsCardDesc:
    "Bawat pagbabago ng estado (MINTED → PLEDGED → IMPAIRED o REDEEMED) ay nagtatala ng hindi nababagong Base event log—inalis ang hinala sa backdated na papel sa pagproseso ng insurance claims.",
  opsTag: "04 · Mga Tagapamahala ng Bodega",
  opsTitle: "Talaan ng Bawas-Timbang Matapos Patuyuin at Paglabas na Aprubado ng Bangko",
  opsDesc:
    "Panatilihin ang tumpak na net dry-weight records at ipatupad ang mahigpit na panuntunan sa paglabas ng ani. Kapag minarkahan ng bangko na bayad na ang utang, isasagawa ng operator ang pinal na pagtubos (REDEEMED).",
  opsBullets: [
    "Malinaw na paghihiwalay ng WAREHOUSE_OPERATOR at DEFAULT_ADMIN",
    "Agarang QR scan lookup gamit ang anumang smartphone sa bodega",
    "Kumpletong audit trail mula pagpasok ng ani hanggang paglabas sa mamimili",
  ],
  opsCardTag: "GATE SA PANGANGALAGA AT PAGLABAS",
  opsCardTitle: "Zero Hindi Awtorisadong Paglabas ng Butil",
  opsCardDesc:
    "Agad na nakikita ng warehouseman kung naka-lock sa sangla ng bangko ang mga sako bago ilabas sa mamimili o gilingan, kaya ligtas ang bodega sa pananagutan sa ilalim ng Act No. 2137.",
  opsCardCta: "Suriin ang mga Aksyon ng Operator →",
  infraTag: "Pinagsasaluhang Imprastraktura ng Beripikasyon",
  infraTitle: "Ang Nagagawa ng AniChain sa Bawat Bulto ng Ani",
  infraDesc:
    "Isang pamantayang digital warehouse receipt ang bumubuo ng muling magagamit na cryptographic evidence para sa bodega ng kooperatiba, rural bank underwriting, at PCIC claims verification.",
  primitives: [
    { title: "Akreditasyon ng CDA Cooperative", desc: "Mga beripikadong kooperatiba ng CDA lamang ang maaaring mag-isyu ng resibo on-chain." },
    { title: "Act No. 2137 Quedan at Lien Log", desc: "Ikinakabit ang pisikal na Paper Quedan # at naunang singil sa bodega (PHP)." },
    { title: "Net Dry Weight at Moisture Audit", desc: "Sinusubaybayan ang timbang sa pagpasok at bawas matapos patuyuin (12%–14% moisture)." },
    { title: "Naipapatupad na Bank Collateral Locks", desc: "Pinipigilan ng cryptographic PLEDGED lock ang dobleng utang o maagang paglabas." },
    { title: "PCIC Policy at Calamity Freeze", desc: "Iniuugnay ang polisa ng crop insurance at itinatala ang beripikadong pinsala." },
    { title: "Zero-Wallet QR at Patunay sa Base", desc: "Maaaring i-scan ng anumang telepono ang sack tag upang makita ang live status sa Base Sepolia." },
  ],
  bannerLead: "Binuo para sa pamamahala, hindi eksperimento:",
  bannerBody: "Isang beses itinatala ang ebidensya sa timbangan at muling ginagamit sa pautang, seguro, at audit.",
  bannerCta: "Buksan ang Live Pilot Console →",
  ctaTag: "Beripikadong ani, bukas na puhunan.",
  ctaTitle: "Handa na bang suriin ang AniChain para sa inyong kooperatiba o rural bank?",
  ctaPrimary: "Buksan ang Pilot Console →",
  ctaSecondary: "I-verify ang Quedan #1",
  footerText: "© 2026 AniChain Labs · Binuo para sa Agrikultural na Pananalapi ng Pilipinas",
};

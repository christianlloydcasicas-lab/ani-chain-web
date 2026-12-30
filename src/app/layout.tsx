import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const SITE_URL = ["https://", "ani-chain-web", ".vercel.app"].join("");
const OG_IMAGE_URL = `${SITE_URL}/og-banner.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ani Chain — Verifiable Digital Warehouse Receipts | Ani Chain Labs",
  description:
    "1-to-1 Digital Twins for Philippine Act No. 2137 warehouse receipts (quedans) — giving rural banks 3-second mobile QR verification with zero farmer crypto wallets or fees.",
  openGraph: {
    title: "Ani Chain — Warehouse receipts lenders can verify in 3 seconds",
    description:
      "Built by Ani Chain Labs. 1-to-1 Digital Twins for Act No. 2137 paper quedans, PCIC insurance linkage, and RA 11057 collateral safeguards.",
    url: SITE_URL,
    siteName: "Ani Chain Labs",
    locale: "en_PH",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Ani Chain — Warehouse receipts lenders can verify in 3 seconds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ani Chain — Warehouse receipts lenders can verify in 3 seconds",
    description:
      "Built by Ani Chain Labs. 1-to-1 Digital Twins for Act No. 2137 paper quedans with zero farmer crypto wallets or fees.",
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-[#07120e] text-[#e8f2ec] font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

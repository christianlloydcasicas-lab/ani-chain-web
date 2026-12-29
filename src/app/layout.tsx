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

export const metadata: Metadata = {
  title: "Ani Chain — Tokenized Warehouse Receipts for Filipino Farmers",
  description:
    "Ani Chain turns agricultural warehouse receipts into ERC-1155 collateral on Base — verifiable, bankable, and redeemable by cooperatives, lenders and insurers.",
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

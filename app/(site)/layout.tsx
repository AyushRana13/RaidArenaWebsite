import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raid Arena | Competition Market on Solana",
  description:
    "Raid Arena is a Web3 prediction market built on Solana — where gladiators compete for honor and stake their predictions in the arena.",
  keywords: ["Solana", "prediction market", "Web3", "gladiator", "Raid Arena"],
  openGraph: {
    title: "Raid Arena | Competition Market on Solana",
    description:
      "The first honor-based competition prediction market on Solana. Enter the arena.",
    type: "website",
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
      className={`${cinzel.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-neutral-950 text-white overflow-x-hidden"
        suppressHydrationWarning
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}

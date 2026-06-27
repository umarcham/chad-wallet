import type { Metadata } from "next";
import { Outfit, Space_Mono } from "next/font/google";
import PrivyProviderWrapper from "@/components/PrivyProviderWrapper";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "ChadWallet | The Trading App for Chads",
  description: "Join ChadWallet to trade, track and master Solana tokens. Simple onboarding with Apple/Google, gasless trades, and live token alerts.",
  keywords: ["Solana", "Crypto Wallet", "Token Swap", "Social Trading", "ChadWallet", "Privy Auth"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030307] text-[#f3f4f6] selection:bg-solana-purple selection:text-white">
        <PrivyProviderWrapper>{children}</PrivyProviderWrapper>
      </body>
    </html>
  );
}

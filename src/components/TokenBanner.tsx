"use client";

import React from "react";
import Link from "next/link";

interface TokenInfo {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
  icon: string;
}

const DEFAULT_TOKENS: TokenInfo[] = [
  { symbol: "SOL", name: "Solana", price: "$142.84", change: "+5.34%", isPositive: true, icon: "⚡" },
  { symbol: "JUP", name: "Jupiter", price: "$0.842", change: "+12.11%", isPositive: true, icon: "🪐" },
  { symbol: "WIF", name: "dogwifhat", price: "$2.14", change: "-3.20%", isPositive: false, icon: "🎩" },
  { symbol: "BONK", name: "Bonk", price: "$0.0000214", change: "+8.45%", isPositive: true, icon: "🐕" },
  { symbol: "POPCAT", name: "Popcat", price: "$1.43", change: "+15.67%", isPositive: true, icon: "🐱" },
  { symbol: "RENDER", name: "Render", price: "$7.65", change: "-1.12%", isPositive: false, icon: "🎨" },
  { symbol: "GIGA", name: "GigaChad", price: "$0.034", change: "+24.89%", isPositive: true, icon: "💪" },
  { symbol: "ME", name: "Magic Eden", price: "$1.89", change: "+6.72%", isPositive: true, icon: "🪄" },
  { symbol: "BOME", name: "Book of Meme", price: "$0.0084", change: "-4.50%", isPositive: false, icon: "📖" },
  { symbol: "PYTH", name: "Pyth Network", price: "$0.384", change: "+2.15%", isPositive: true, icon: "🔮" },
];

interface TokenBannerProps {
  direction?: "left" | "right";
  speed?: number;
}

export default function TokenBanner({ direction = "left", speed = 30 }: TokenBannerProps) {
  // Triple the tokens to make sure the loop is infinite and seamless
  const tokens = [...DEFAULT_TOKENS, ...DEFAULT_TOKENS, ...DEFAULT_TOKENS];
  const scrollClass = direction === "left" ? "animate-scroll-left" : "animate-scroll-right";

  return (
    <div className="w-full bg-[#07070f] border-y border-white/5 py-2.5 overflow-hidden select-none relative z-40">
      {/* Subtle overlay gradients for fade edges */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#030307] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#030307] to-transparent z-10 pointer-events-none" />

      <div className={scrollClass}>
        {tokens.map((token, index) => (
          <Link
            key={`${token.symbol}-${index}`}
            href={`/trade?token=${token.symbol}`}
            className="flex items-center gap-2.5 mx-6 py-1 px-3.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200 cursor-pointer"
          >
            <span className="text-base flex items-center justify-center w-6 h-6 rounded-full bg-white/5">
              {token.icon}
            </span>
            <span className="font-semibold text-sm text-white/90">{token.symbol}</span>
            <span className="text-xs text-white/50 font-mono">{token.price}</span>
            <span
              className={`text-xs font-semibold font-mono ${
                token.isPositive ? "text-solana-green" : "text-rose-500"
              }`}
            >
              {token.change}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

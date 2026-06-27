"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { usePrivy } from "@/components/PrivyProviderWrapper";
import { 
  ArrowLeft, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Settings, 
  Search, 
  Coins, 
  History,
  Info,
  ExternalLink,
  Wallet
} from "lucide-react";

// Types
interface TokenItem {
  symbol: string;
  name: string;
  mint: string;
  pairAddress: string;
  icon: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
}

const SUPPORTED_TOKENS: TokenItem[] = [
  {
    symbol: "SOL",
    name: "Solana",
    mint: "So11111111111111111111111111111111111111112",
    pairAddress: "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE", // Orca SOL/USDC pool
    icon: "⚡",
    price: 142.84,
    change24h: 5.34,
    volume24h: 384910300,
    marketCap: 66804910200,
    liquidity: 18490200
  },
  {
    symbol: "JUP",
    name: "Jupiter",
    mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
    pairAddress: "C1MgLojNLWBKADvu9BHdtgzz1oZX4dZ5zGdGcgvvW8Wz", // Orca JUP/SOL pool
    icon: "🪐",
    price: 0.842,
    change24h: 12.11,
    volume24h: 42910300,
    marketCap: 1130491000,
    liquidity: 8490200
  },
  {
    symbol: "WIF",
    name: "dogwifhat",
    mint: "BbydPty2qDLNjoeHtWiFjBfibBvBkXK84agHuU2rpump",
    pairAddress: "5LSTGoUgA7ghhDBgWG1Ego2Eq839x5yZUDqoXxsPztwz", // Raydium WIF/SOL pool
    icon: "🎩",
    price: 2.14,
    change24h: -3.20,
    volume24h: 84910200,
    marketCap: 2140491000,
    liquidity: 12490200
  },
  {
    symbol: "BONK",
    name: "Bonk",
    mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    pairAddress: "5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9", // Orca BONK/SOL pool
    icon: "🐕",
    price: 0.0000214,
    change24h: 8.45,
    volume24h: 21910300,
    marketCap: 1490204900,
    liquidity: 6490200
  },
  {
    symbol: "POPCAT",
    name: "Popcat",
    mint: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr",
    pairAddress: "FRhB8L7Y9Qq41qZXYLtC2nw8An1RJfLLxRF2x9RwLLMo", // Orca POPCAT/SOL pool
    icon: "🐱",
    price: 1.43,
    change24h: 15.67,
    volume24h: 31490200,
    marketCap: 1430491000,
    liquidity: 9490200
  },
  {
    symbol: "GIGA",
    name: "GigaChad",
    mint: "63LfDmNb3MQ8mw9MtZ2To9bEA2M71kZUUGq5tiJxcqj9",
    pairAddress: "4xxM4cdb6MEsCxM52xvYqkNbzvdeWWsPDZrBcTqVGUar", // Raydium GIGA/SOL pool
    icon: "💪",
    price: 0.034,
    change24h: 24.89,
    volume24h: 18490200,
    marketCap: 342000000,
    liquidity: 4890200
  },
  {
    symbol: "ME",
    name: "Magic Eden",
    mint: "MEFNBXixkEbait3xn9bkm8WsJzXtVsaJEn4c8Sam21u",
    pairAddress: "82pU8g2jQDyDfuH5nmCgFANS4vKTv6tPXe4WBDHRRyWh", // Raydium ME/SOL pool
    icon: "🪄",
    price: 1.89,
    change24h: 6.72,
    volume24h: 15490200,
    marketCap: 1890000000,
    liquidity: 7890200
  }
];

function TradingDashboardContent() {
  const { login, authenticated, user } = usePrivy();
  const searchParams = useSearchParams();
  const initialToken = searchParams.get("token") || "SOL";

  // State
  const [tokens, setTokens] = useState<TokenItem[]>(SUPPORTED_TOKENS);
  const [selectedToken, setSelectedToken] = useState<TokenItem>(SUPPORTED_TOKENS[0]);
  const [tokenSearch, setTokenSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"trades" | "holders">("trades");
  
  // Swap panel state
  const [swapType, setSwapType] = useState<"buy" | "sell">("buy");
  const [payAmount, setPayAmount] = useState("1");
  const [receiveAmount, setReceiveAmount] = useState("");
  const [slippage, setSlippage] = useState("0.5");
  const [liveTrades, setLiveTrades] = useState<any[]>([]);
  const [holders, setHolders] = useState<any[]>([]);
  const [isLoadingPrice, setIsLoadingPrice] = useState(false);

  // Position state (simulated)
  const [positions, setPositions] = useState<any[]>([
    { symbol: "SOL", amount: "5.40", avgPrice: 135.20, value: 771.33, pnl: "+$41.26", pnlPct: "+5.6%" },
    { symbol: "GIGA", amount: "15,000", avgPrice: 0.029, value: 510.00, pnl: "+$75.00", pnlPct: "+17.2%" }
  ]);

  // Set active token from query params
  useEffect(() => {
    const matchedToken = SUPPORTED_TOKENS.find(
      (t) => t.symbol.toUpperCase() === initialToken.toUpperCase()
    );
    if (matchedToken) {
      setSelectedToken(matchedToken);
    }
  }, [initialToken]);

  // Fetch real-time token price using DEXScreener
  useEffect(() => {
    const fetchTokenData = async () => {
      setIsLoadingPrice(true);
      try {
        const response = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${selectedToken.mint}`
        );
        const data = await response.json();
        if (data.pairs && data.pairs.length > 0) {
          const mainPair = data.pairs.find((p: any) => p.quoteToken.symbol === "USDC" || p.quoteToken.symbol === "SOL") || data.pairs[0];
          
          const updatedToken: TokenItem = {
            ...selectedToken,
            price: parseFloat(mainPair.priceUsd) || selectedToken.price,
            change24h: mainPair.priceChange?.h24 || selectedToken.change24h,
            volume24h: mainPair.volume?.h24 || selectedToken.volume24h,
            marketCap: mainPair.fdv || selectedToken.marketCap,
            liquidity: mainPair.liquidity?.usd || selectedToken.liquidity,
            pairAddress: mainPair.pairAddress || selectedToken.pairAddress
          };
          
          setSelectedToken(updatedToken);

          // Update the list as well
          setTokens((prevList) =>
            prevList.map((t) => (t.symbol === selectedToken.symbol ? updatedToken : t))
          );
        }
      } catch (err) {
        console.error("Error fetching live price:", err);
      } finally {
        setIsLoadingPrice(false);
      }
    };

    fetchTokenData();
    const interval = setInterval(fetchTokenData, 15000); // Poll every 15s
    return () => clearInterval(interval);
  }, [selectedToken.mint]);

  // Generate simulated holders
  useEffect(() => {
    const generateHolders = () => {
      const generated = Array.from({ length: 6 }).map((_, idx) => {
        const pct = idx === 0 ? 4.25 : parseFloat((3.8 - idx * 0.6).toFixed(2));
        const balance = Math.round((selectedToken.marketCap * (pct / 100)) / selectedToken.price);
        const value = balance * selectedToken.price;
        return {
          rank: idx + 1,
          address: `${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`,
          balance: balance.toLocaleString(),
          pct: `${pct}%`,
          value: `$${Math.round(value).toLocaleString()}`
        };
      });
      setHolders(generated);
    };

    generateHolders();
  }, [selectedToken]);

  // Simulate active stream of live trades
  useEffect(() => {
    const initialTrades = Array.from({ length: 8 }).map(() => generateRandomTrade());
    setLiveTrades(initialTrades);

    const interval = setInterval(() => {
      setLiveTrades((prev) => [generateRandomTrade(), ...prev.slice(0, 7)]);
    }, 4000);

    return () => clearInterval(interval);
  }, [selectedToken]);

  // Calculate swap amounts
  useEffect(() => {
    const val = parseFloat(payAmount);
    if (isNaN(val) || val <= 0) {
      setReceiveAmount("");
      return;
    }

    if (swapType === "buy") {
      // Buy token with SOL / USDC
      // For simplicity: SOL is around $142. If pay is in SOL:
      const solToUsdRate = 142.84;
      const receiveVal = (val * solToUsdRate) / selectedToken.price;
      setReceiveAmount(receiveVal.toFixed(selectedToken.price < 0.01 ? 0 : 2));
    } else {
      // Sell token for SOL / USDC
      const solToUsdRate = 142.84;
      const receiveVal = (val * selectedToken.price) / solToUsdRate;
      setReceiveAmount(receiveVal.toFixed(4));
    }
  }, [payAmount, selectedToken, swapType]);

  const generateRandomTrade = () => {
    const isBuy = Math.random() > 0.45;
    const amount = Math.random() * (selectedToken.price > 100 ? 5 : 5000);
    const totalUsd = amount * selectedToken.price;
    return {
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      isBuy,
      amount: amount.toFixed(selectedToken.price < 0.01 ? 0 : 2),
      total: `$${totalUsd.toFixed(2)}`,
      maker: `${Math.random().toString(36).substring(2, 5)}...${Math.random().toString(36).substring(2, 5)}`
    };
  };

  const handleExecuteSwap = () => {
    if (!authenticated) {
      login();
      return;
    }
    alert(`Success! Simulated Swap executed:\n${swapType.toUpperCase()} ${payAmount} ${swapType === "buy" ? "SOL" : selectedToken.symbol} for ${receiveAmount} ${swapType === "buy" ? selectedToken.symbol : "SOL"}`);
  };

  const filteredTokens = tokens.filter((t) =>
    t.symbol.toLowerCase().includes(tokenSearch.toLowerCase()) ||
    t.name.toLowerCase().includes(tokenSearch.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-[#030307] text-[#f3f4f6]">
      
      {/* Upper Navigation Header */}
      <header className="glass-panel border-x-0 border-t-0 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/" 
            className="p-1.5 rounded-lg hover:bg-white/5 border border-white/5 transition-all text-white/70 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2">
            <Image 
              src="/brand-assets/logo/light.png" 
              alt="Logo" 
              width={26} 
              height={26} 
              className="w-6 h-6 object-contain" 
            />
            <span className="font-extrabold tracking-tight text-white hidden sm:inline">
              CHAD<span className="text-solana-purple">WALLET</span>
            </span>
          </div>
        </div>

        {/* Selected token quick view */}
        <div className="flex items-center gap-3">
          <span className="text-lg">{selectedToken.icon}</span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-white">{selectedToken.symbol}</span>
              <span className="text-[10px] text-white/50">{selectedToken.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs font-bold text-white/90">
                ${selectedToken.price < 0.001 ? selectedToken.price.toFixed(8) : selectedToken.price.toFixed(2)}
              </span>
              <span className={`text-[10px] font-bold flex items-center font-mono ${selectedToken.change24h >= 0 ? "text-solana-green" : "text-rose-500"}`}>
                {selectedToken.change24h >= 0 ? "+" : ""}{selectedToken.change24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* User wallet indicator */}
        <div>
          {authenticated && user?.wallet ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-mono">
              <Wallet className="w-3.5 h-3.5 text-solana-purple" />
              <span>
                {user.wallet.address.substring(0, 4)}...{user.wallet.address.substring(user.wallet.address.length - 4)}
              </span>
            </div>
          ) : (
            <button
              onClick={login}
              className="px-3.5 py-1.5 rounded-lg bg-white text-black hover:bg-neutral-200 transition-all text-xs font-bold active:scale-95 flex items-center gap-1.5"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      {/* Main trading columns dashboard */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* COLUMN 1: LEFT SIDEBAR (Token List) */}
        <aside className="w-full lg:w-[280px] border-r border-white/5 bg-[#05050b] flex flex-col shrink-0">
          <div className="p-4 border-b border-white/5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/35" />
              <input
                type="text"
                placeholder="Search symbol / address"
                value={tokenSearch}
                onChange={(e) => setTokenSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-black border border-white/5 hover:border-white/15 focus:border-solana-purple/50 focus:outline-none text-xs text-white placeholder-white/30 transition-all font-mono"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-white/[0.03]">
            {filteredTokens.map((tk) => {
              const isActive = selectedToken.symbol === tk.symbol;
              return (
                <button
                  key={tk.symbol}
                  onClick={() => setSelectedToken(tk)}
                  className={`w-full text-left p-3.5 flex items-center justify-between transition-all ${
                    isActive 
                      ? "bg-solana-purple/10 border-l-[3px] border-solana-purple" 
                      : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base w-7 h-7 bg-white/5 border border-white/5 rounded-full flex items-center justify-center">
                      {tk.icon}
                    </span>
                    <div>
                      <div className="font-bold text-xs text-white">{tk.symbol}</div>
                      <div className="text-[10px] text-white/40">{tk.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs text-white/90">
                      ${tk.price < 0.001 ? tk.price.toFixed(6) : tk.price.toFixed(2)}
                    </div>
                    <div className={`text-[10px] font-mono font-semibold ${tk.change24h >= 0 ? "text-solana-green" : "text-rose-500"}`}>
                      {tk.change24h >= 0 ? "+" : ""}{tk.change24h.toFixed(1)}%
                    </div>
                  </div>
                </button>
              );
            })}

            {filteredTokens.length === 0 && (
              <div className="p-8 text-center text-xs text-white/30 font-mono">
                No matching tokens found.
              </div>
            )}
          </div>
        </aside>

        {/* COLUMN 2: MIDDLE COLUMN (Metrics + Chart + Trades/Holders) */}
        <main className="flex-1 flex flex-col bg-[#030307] overflow-y-auto min-w-0 border-r border-white/5">
          
          {/* Quick Metrics Bar */}
          <div className="p-4 border-b border-white/5 bg-[#06060c] grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-white/40 block mb-1">Market Cap</span>
              <span className="font-mono text-white/90 font-bold">
                ${Math.round(selectedToken.marketCap).toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">Liquidity</span>
              <span className="font-mono text-white/90 font-bold">
                ${Math.round(selectedToken.liquidity).toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">24h Volume</span>
              <span className="font-mono text-white/90 font-bold">
                ${Math.round(selectedToken.volume24h).toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">DEX Contract</span>
              <span className="font-mono text-solana-purple font-bold flex items-center gap-1 cursor-pointer hover:underline">
                {selectedToken.mint.substring(0, 4)}...{selectedToken.mint.substring(selectedToken.mint.length - 4)}
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Interactive Chart Container */}
          <div className="w-full aspect-[16/9.5] min-h-[350px] relative bg-black/40 border-b border-white/5">
            {/* Embed official DEXScreener dark-mode iframe widget using the verified pair address */}
            <iframe 
              key={selectedToken.pairAddress}
              src={`https://dexscreener.com/solana/${selectedToken.pairAddress}?embed=1&theme=dark&trades=0&info=0`}
              className="absolute inset-0 w-full h-full border-0"
              title={`${selectedToken.symbol} chart`}
            />
          </div>

          {/* Bottom Tabs Section (Live Trades & Holder Ratios) */}
          <div className="flex-1 flex flex-col min-h-[250px]">
            <div className="flex border-b border-white/5 bg-[#05050a] px-4">
              <button
                onClick={() => setActiveTab("trades")}
                className={`py-3 px-4 font-bold text-xs border-b-[2px] transition-all flex items-center gap-1.5 ${
                  activeTab === "trades" 
                    ? "border-solana-purple text-white" 
                    : "border-transparent text-white/40 hover:text-white/70"
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" /> Live Trades
              </button>
              <button
                onClick={() => setActiveTab("holders")}
                className={`py-3 px-4 font-bold text-xs border-b-[2px] transition-all flex items-center gap-1.5 ${
                  activeTab === "holders" 
                    ? "border-solana-purple text-white" 
                    : "border-transparent text-white/40 hover:text-white/70"
                }`}
              >
                <Coins className="w-3.5 h-3.5" /> Top Holders
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto">
              
              {/* LIVE TRADES LIST */}
              {activeTab === "trades" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="text-white/40 border-b border-white/5 pb-2">
                        <th className="pb-2 font-normal">Time</th>
                        <th className="pb-2 font-normal">Type</th>
                        <th className="pb-2 font-normal text-right">Amount</th>
                        <th className="pb-2 font-normal text-right">Total (USD)</th>
                        <th className="pb-2 font-normal text-right">Wallet</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.02]">
                      {liveTrades.map((tr, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.01]">
                          <td className="py-2.5 text-white/50">{tr.time}</td>
                          <td className={`py-2.5 font-bold ${tr.isBuy ? "text-solana-green" : "text-rose-500"}`}>
                            {tr.isBuy ? "BUY" : "SELL"}
                          </td>
                          <td className="py-2.5 text-right text-white/90">
                            {tr.amount} {selectedToken.symbol}
                          </td>
                          <td className="py-2.5 text-right font-bold text-white/90">{tr.total}</td>
                          <td className="py-2.5 text-right text-solana-purple hover:underline cursor-pointer">
                            {tr.maker}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* HOLDERS Ratios LIST */}
              {activeTab === "holders" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="text-white/40 border-b border-white/5 pb-2">
                        <th className="pb-2 font-normal">Rank</th>
                        <th className="pb-2 font-normal">Wallet Address</th>
                        <th className="pb-2 font-normal text-right">Balance</th>
                        <th className="pb-2 font-normal text-right">Percentage</th>
                        <th className="pb-2 font-normal text-right">Value (USD)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.02]">
                      {holders.map((hd) => (
                        <tr key={hd.rank} className="hover:bg-white/[0.01]">
                          <td className="py-2.5 text-white/50">{hd.rank}</td>
                          <td className="py-2.5 text-solana-purple hover:underline cursor-pointer">{hd.address}</td>
                          <td className="py-2.5 text-right text-white/90">{hd.balance}</td>
                          <td className="py-2.5 text-right font-bold text-white">{hd.pct}</td>
                          <td className="py-2.5 text-right text-solana-green font-bold">{hd.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* COLUMN 3: RIGHT PANEL (Swap + Portfolio Positions) */}
        <aside className="w-full lg:w-[320px] border-l border-white/5 bg-[#05050b] p-4.5 flex flex-col gap-5 shrink-0">
          
          {/* SWAP CARD PANEL */}
          <div className="glass-panel rounded-2xl p-4.5 flex flex-col gap-4 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-extrabold text-sm text-white">Swap Tokens</span>
              <button className="p-1 rounded hover:bg-white/5 border border-transparent hover:border-white/5 transition-all text-white/50 hover:text-white">
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Buy / Sell Toggle switches */}
            <div className="flex bg-black/40 border border-white/5 p-1 rounded-xl">
              <button
                onClick={() => setSwapType("buy")}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                  swapType === "buy" 
                    ? "bg-solana-green/20 text-solana-green border border-solana-green/30" 
                    : "text-white/50 hover:text-white"
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setSwapType("sell")}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                  swapType === "sell" 
                    ? "bg-rose-500/20 text-rose-500 border border-rose-500/30" 
                    : "text-white/50 hover:text-white"
                }`}
              >
                Sell
              </button>
            </div>

            {/* Pay Entry */}
            <div>
              <div className="flex items-center justify-between text-[11px] text-white/40 mb-1.5">
                <span>Pay Amount</span>
                <span>Balance: 8.52 SOL</span>
              </div>
              <div className="flex items-center justify-between bg-black/60 border border-white/5 rounded-xl p-3">
                <input
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="bg-transparent font-mono text-base font-bold text-white w-28 outline-none focus:ring-0"
                />
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-xs font-bold text-white">
                    {swapType === "buy" ? "SOL" : selectedToken.symbol}
                  </span>
                </div>
              </div>
            </div>

            {/* Swap direction arrow */}
            <div className="flex justify-center -my-2 relative z-10">
              <div className="w-7 h-7 bg-neutral-900 border border-white/5 rounded-full flex items-center justify-center text-white/50 shadow-md">
                ↓
              </div>
            </div>

            {/* Receive Entry */}
            <div>
              <div className="flex items-center justify-between text-[11px] text-white/40 mb-1.5">
                <span>Receive (Estimated)</span>
                <span>Balance: 0.00</span>
              </div>
              <div className="flex items-center justify-between bg-black/60 border border-white/5 rounded-xl p-3 opacity-90">
                <input
                  type="text"
                  value={receiveAmount}
                  readOnly
                  className="bg-transparent font-mono text-base font-bold text-white/80 w-28 outline-none"
                  placeholder="0.00"
                />
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-xs font-bold text-white">
                    {swapType === "buy" ? selectedToken.symbol : "SOL"}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick slippage buttons */}
            <div className="flex items-center justify-between text-[10px] text-white/40">
              <span>Slippage Tolerance</span>
              <div className="flex gap-1.5">
                {["0.1", "0.5", "1.0"].map((slip) => (
                  <button
                    key={slip}
                    onClick={() => setSlippage(slip)}
                    className={`px-2 py-0.5 rounded border transition-all ${
                      slippage === slip 
                        ? "bg-solana-purple/20 border-solana-purple text-white font-bold" 
                        : "border-white/5 text-white/40 hover:text-white"
                    }`}
                  >
                    {slip}%
                  </button>
                ))}
              </div>
            </div>

            {/* Slippage warning */}
            {parseFloat(slippage) > 0.5 && (
              <p className="text-[10px] text-amber-500 leading-snug flex items-start gap-1">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                High slippage. Swaps may lose value if price moves fast.
              </p>
            )}

            {/* Action button */}
            <button
              onClick={handleExecuteSwap}
              className={`w-full py-3 rounded-xl font-bold transition-all text-sm active:scale-95 mt-2 ${
                swapType === "buy" 
                  ? "bg-gradient-to-r from-solana-green to-emerald-500 text-black shadow-lg shadow-solana-green/20" 
                  : "bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-lg shadow-rose-500/20"
              }`}
            >
              {authenticated ? `Execute ${swapType.toUpperCase()}` : "Connect Wallet & Trade"}
            </button>
          </div>

          {/* PORTFOLIO POSITIONS LIST */}
          <div className="glass-panel rounded-2xl p-4.5 flex-1 flex flex-col gap-3.5 overflow-hidden min-h-[220px]">
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="font-extrabold text-sm text-white">Your Positions</span>
              <span className="text-[10px] text-solana-green font-mono font-bold">$1,281.33 Total</span>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
              {positions.map((pos, idx) => (
                <div key={idx} className="bg-black/30 border border-white/5 rounded-xl p-3 text-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-white">{pos.symbol}</span>
                    <span className="font-mono text-white/50">{pos.amount} {pos.symbol}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <div>
                      Avg: <span className="font-mono text-white/70">${pos.avgPrice}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white/80">${pos.value.toFixed(2)}</span>
                      <span className="font-mono font-bold text-solana-green">{pos.pnl} ({pos.pnlPct})</span>
                    </div>
                  </div>
                </div>
              ))}

              {positions.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-xs text-white/30 font-mono py-12">
                  <History className="w-6 h-6 text-white/20 mb-2" />
                  No open positions.
                </div>
              )}
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}

export default function TradingDashboard() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#030307] text-[#f3f4f6]">
        <div className="w-10 h-10 border-4 border-solana-purple border-t-transparent rounded-full animate-spin mb-4" />
        <span className="font-bold text-sm text-white/60 tracking-wider uppercase">Loading Dashboard...</span>
      </div>
    }>
      <TradingDashboardContent />
    </Suspense>
  );
}

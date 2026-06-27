"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { usePrivy } from "@/components/PrivyProviderWrapper";
import TokenBanner from "@/components/TokenBanner";
import { 
  Rocket, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  ChevronRight, 
  ArrowRight,
  Download,
  AppWindow,
  Users
} from "lucide-react";

export default function LandingPage() {
  const { login, authenticated, logout, user } = usePrivy();
  const router = useRouter();
  const [activeLeaderboardTab, setActiveLeaderboardTab] = useState<"daily" | "weekly" | "alltime">("daily");

  const handleLogin = () => {
    if (authenticated) {
      router.push("/trade");
    } else {
      login();
    }
  };

  // Mock data for Leaderboard
  const LEADERBOARD_DATA = {
    daily: [
      { rank: 1, name: "GigaChad_SOL", profit: "+$24,582.40", avatar: "🦁", pct: "+182.4%" },
      { rank: 2, name: "doge_whisperer", profit: "+$18,432.10", avatar: "🐕", pct: "+124.9%" },
      { rank: 3, name: "pepe_whale", profit: "+$15,892.30", avatar: "🐸", pct: "+98.3%" },
      { rank: 4, name: "solana_maxi", profit: "+$12,400.15", avatar: "🦅", pct: "+74.1%" },
    ],
    weekly: [
      { rank: 1, name: "solana_maxi", profit: "+$142,391.20", avatar: "🦅", pct: "+852.1%" },
      { rank: 2, name: "GigaChad_SOL", profit: "+$118,482.90", avatar: "🦁", pct: "+629.4%" },
      { rank: 3, name: "degengod", profit: "+$94,284.10", avatar: "⚡", pct: "+412.3%" },
      { rank: 4, name: "popcat_pumper", profit: "+$76,492.30", avatar: "🐱", pct: "+310.8%" },
    ],
    alltime: [
      { rank: 1, name: "GigaChad_SOL", profit: "+$1,894,204.40", avatar: "🦁", pct: "+12,492%" },
      { rank: 2, name: "solana_maxi", profit: "+$1,482,903.10", avatar: "🦅", pct: "+8,921%" },
      { rank: 3, name: "whale_watcher", profit: "+$984,209.30", avatar: "🐳", pct: "+5,310%" },
      { rank: 4, name: "frank_degods", profit: "+$812,403.90", avatar: "🧙‍♂️", pct: "+4,129%" },
    ]
  };

  const orbitAvatars = [
    { text: "🦁", size: "w-10 h-10", position: "top-[10%] left-[20%]", label: "@gigachad" },
    { text: "🐸", size: "w-12 h-12", position: "top-[40%] right-[10%]", label: "@pepe_whale" },
    { text: "🦅", size: "w-9 h-9", position: "bottom-[15%] left-[30%]", label: "@sol_maxi" },
    { text: "🐕", size: "w-11 h-11", position: "bottom-[25%] right-[25%]", label: "@doge_lord" },
    { text: "🐱", size: "w-10 h-10", position: "top-[20%] right-[30%]", label: "@popcat_fan" },
  ];

  return (
    <div className="flex flex-col min-h-screen relative bg-[#030307] text-[#f3f4f6] font-sans selection:bg-solana-purple selection:text-white">
      {/* Space particle backdrop background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(153,69,255,0.18),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Banner */}
      <TokenBanner direction="left" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 glass-panel border-x-0 border-t-0 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
          <Image 
            src="/brand-assets/logo/light.png" 
            alt="ChadWallet Logo" 
            width={34} 
            height={34} 
            className="w-8 h-8 object-contain" 
          />
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-white to-solana-purple bg-clip-text text-transparent">
            CHAD<span className="text-solana-purple">WALLET</span>
          </span>
        </Link>

        {/* Action buttons */}
        <div className="flex items-center gap-4">
          <a 
            href="#download"
            className="hidden md:flex items-center gap-2 text-sm text-white/70 hover:text-white font-medium transition-colors"
          >
            <Download className="w-4 h-4" /> Download App
          </a>
          
          {authenticated ? (
            <div className="flex items-center gap-3">
              <Link
                href="/trade"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-solana-purple to-indigo-600 hover:from-solana-purple/90 hover:to-indigo-600/90 text-sm font-bold text-white transition-all shadow-lg shadow-solana-purple/20 active:scale-95"
              >
                Launch Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-3.5 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-sm text-white/70 hover:text-white font-medium transition-all"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="px-4.5 py-2 rounded-lg bg-white text-black hover:bg-white/90 text-sm font-extrabold transition-all shadow-lg active:scale-95 flex items-center gap-2"
            >
              Sign In <ChevronRight className="w-4 h-4 text-black" />
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center">
        
        {/* HERO SECTION */}
        <section className="w-full max-w-7xl px-6 pt-20 pb-16 flex flex-col items-center text-center relative z-20">
          
          {/* Subtle tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-solana-purple/20 bg-solana-purple/5 text-solana-purple text-xs font-bold tracking-wide uppercase mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" /> Social crypto trading is here
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            chadwallet
          </h1>

          <p className="text-2xl sm:text-3xl font-extrabold text-white/90 mb-4 font-mono uppercase tracking-wide">
            where traders become legends
          </p>

          <p className="text-base sm:text-lg text-white/60 max-w-xl mb-10 leading-relaxed">
            From memecoins to viral tokens, trade any Solana asset in seconds. Connect with top chads, follow winning trades, and secure your bags.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4.5">
            {authenticated ? (
              <Link
                href="/trade"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-solana-purple to-indigo-600 hover:from-solana-purple/90 hover:to-indigo-600/90 text-base font-extrabold text-white transition-all shadow-xl shadow-solana-purple/35 active:scale-95 flex items-center justify-center gap-2.5"
              >
                Go to Trading App <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <button
                onClick={handleLogin}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-solana-purple to-indigo-600 hover:from-solana-purple/90 hover:to-indigo-600/90 text-base font-extrabold text-white transition-all shadow-xl shadow-solana-purple/35 active:scale-95 flex items-center justify-center gap-2.5"
              >
                Start Trading <ArrowRight className="w-5 h-5" />
              </button>
            )}
            
            <a
              href="#download"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-white/5 text-base font-semibold text-white/90 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2.5"
            >
              Download App
            </a>
          </div>

          {/* Embedded Looping App Preview inside simulated phone frame */}
          <div className="mt-16 w-full max-w-[800px] px-4 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#030307] via-transparent to-transparent z-10 pointer-events-none" />
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-solana-purple/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative mx-auto max-w-[290px] md:max-w-[320px] rounded-[48px] border-[10px] border-white/10 bg-[#090910] shadow-[0_25px_60px_-15px_rgba(153,69,255,0.4)] overflow-hidden aspect-[9/19.5]">
              {/* Dynamic Island */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-30 flex items-center justify-center">
                <div className="w-2 h-2 bg-neutral-800 rounded-full ml-auto mr-4" />
              </div>
              
              {/* Looping brand video */}
              <video 
                className="w-full h-full object-cover relative z-20"
                autoPlay 
                loop 
                muted 
                playsInline
              >
                <source src="/brand-assets/video/chadwallet.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

        </section>

        {/* SECTION 2: WEBPAGE DASHBOARD SHOWCASE */}
        <section className="w-full max-w-7xl px-6 py-24 flex flex-col items-center">
          <div className="text-center mb-16">
            <p className="text-solana-purple text-sm font-extrabold uppercase tracking-widest font-mono mb-3">NOW AVAILABLE ON WEB</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              trade from anywhere. never lose a beat.
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Open a trade on your phone, track metrics on your laptop. Monitor token flows, holders, and charts in real-time.
            </p>
          </div>

          {/* Web dashboard mockup with overlapping mobile screen */}
          <div className="w-full relative rounded-2xl border border-white/5 bg-[#090912]/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
            {/* Ambient background glows */}
            <div className="absolute top-10 left-10 w-96 h-96 bg-solana-purple/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-solana-green/5 rounded-full blur-[100px] pointer-events-none" />
            
            {/* Header toolbar */}
            <div className="border-b border-white/5 px-4.5 py-3 flex items-center gap-2 bg-[#06060c]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="mx-auto bg-white/5 border border-white/5 rounded-md text-[11px] text-white/40 px-12 py-1 font-mono">
                chadwallet.com/trade
              </div>
            </div>

            {/* Trading dashboard image placeholder / graphic */}
            <div className="relative aspect-[16/10] w-full bg-[#05050a] flex items-center justify-center p-4">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] bg-[size:20px_20px]" />
              
              {/* Simulate real trading view */}
              <div className="w-full h-full flex gap-3 text-xs opacity-90">
                {/* Dashboard Left list */}
                <div className="w-1/4 bg-[#0a0a14] rounded-lg border border-white/5 p-3 flex flex-col gap-3">
                  <div className="font-bold text-white flex items-center justify-between border-b border-white/5 pb-2">
                    <span>Trending Tokens</span>
                    <span className="text-solana-green">🔥 Live</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { s: "SOL", name: "Solana", p: "$142.84", c: "+5.3%", up: true },
                      { s: "GIGA", name: "GigaChad", p: "$0.034", c: "+24.8%", up: true },
                      { s: "POPCAT", name: "Popcat", p: "$1.43", c: "+15.6%", up: true },
                      { s: "JUP", name: "Jupiter", p: "$0.84", c: "+12.1%", up: true },
                      { s: "WIF", name: "dogwifhat", p: "$2.14", c: "-3.2%", up: false },
                    ].map((tk, idx) => (
                      <div key={idx} className="flex items-center justify-between p-1.5 hover:bg-white/5 rounded transition-all">
                        <div>
                          <div className="font-bold text-white">{tk.s}</div>
                          <div className="text-[10px] text-white/50">{tk.name}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-white/80">{tk.p}</div>
                          <div className={`font-mono text-[10px] ${tk.up ? "text-solana-green" : "text-rose-500"}`}>{tk.c}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dashboard Middle chart */}
                <div className="flex-1 bg-[#0a0a14] rounded-lg border border-white/5 p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-white text-sm">GIGA / USDC</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-solana-purple/20 text-solana-purple border border-solana-purple/30">Meme</span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-white/50 font-mono">
                      <span>MCAP: <b className="text-white">$342M</b></span>
                      <span>LIQ: <b className="text-white">$12.4M</b></span>
                    </div>
                  </div>
                  {/* Simulated Candle Chart */}
                  <div className="flex-1 relative bg-black/30 rounded border border-white/5 flex items-end p-2 gap-1.5 overflow-hidden">
                    <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none opacity-20">
                      <div className="border-b border-white w-full" />
                      <div className="border-b border-white w-full" />
                      <div className="border-b border-white w-full" />
                      <div className="border-b border-white w-full" />
                    </div>
                    {[35, 45, 40, 55, 50, 75, 65, 80, 70, 95, 90, 110, 100, 130, 125, 140].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                        <div className="w-[2px] bg-solana-green h-[80%] opacity-40" />
                        <div className="w-full max-w-[8px] bg-solana-green rounded-sm" style={{ height: `${h}%` }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dashboard Right Swap */}
                <div className="w-1/4 bg-[#0a0a14] rounded-lg border border-white/5 p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-2 border-b border-white/5 pb-2">
                      <button className="flex-1 py-1 rounded bg-solana-purple/20 border border-solana-purple/40 font-bold text-center text-white">Buy</button>
                      <button className="flex-1 py-1 rounded hover:bg-white/5 text-white/60 text-center">Sell</button>
                    </div>
                    <div className="mt-4 flex flex-col gap-3">
                      <div>
                        <div className="text-[10px] text-white/50 mb-1">Pay</div>
                        <div className="flex items-center justify-between bg-black/40 border border-white/5 p-2 rounded">
                          <input type="text" value="10" className="bg-transparent font-mono text-white w-20 outline-none" readOnly />
                          <span className="font-bold text-white">SOL</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-white/50 mb-1">Receive (est.)</div>
                        <div className="flex items-center justify-between bg-black/40 border border-white/5 p-2 rounded">
                          <input type="text" value="42,000" className="bg-transparent font-mono text-white w-20 outline-none" readOnly />
                          <span className="font-bold text-white text-solana-purple">GIGA</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="w-full py-2.5 rounded-lg bg-gradient-to-r from-solana-purple to-indigo-600 text-white font-bold transition-all shadow-md active:scale-95">
                    Connect Wallet & Swap
                  </button>
                </div>
              </div>

              {/* Overlapping mobile app phone mockup */}
              <div className="absolute bottom-[-40px] right-8 w-44 md:w-52 aspect-[9/19.5] rounded-[30px] border-[5px] border-white/10 bg-[#090910] shadow-[0_20px_50px_rgba(153,69,255,0.4)] overflow-hidden pointer-events-none group-hover:translate-y-[-10px] transition-all duration-300">
                <Image
                  src="/brand-assets/flow/portfolio-4.png"
                  alt="Portfolio Flow"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: SOCIAL FEATURES (fomo.family cards grid) */}
        <section className="w-full max-w-7xl px-6 py-20 relative z-20">
          <div className="text-center mb-16">
            <p className="text-solana-green text-sm font-extrabold uppercase tracking-widest font-mono mb-3">NEVER MISS OUT AGAIN</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              the only social-first trading app
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Follow successful wallets, duplicate trades instantly, and discuss tokens in a social community dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* CARD 1: LEADERBOARD */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6.5 flex flex-col justify-between aspect-square">
              <div>
                <p className="text-solana-purple text-xs font-bold uppercase tracking-wider mb-2">Leaderboard</p>
                <h3 className="text-xl font-bold text-white mb-6">become a legend, top the leaderboard</h3>
                
                {/* Tabs */}
                <div className="flex gap-1.5 bg-black/40 border border-white/5 p-1 rounded-lg mb-5 text-[11px] font-bold text-white/50">
                  {["daily", "weekly", "alltime"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveLeaderboardTab(tab as any)}
                      className={`flex-1 py-1.5 rounded-md transition-all ${
                        activeLeaderboardTab === tab 
                          ? "bg-solana-purple/20 text-white border border-solana-purple/30" 
                          : "hover:text-white"
                      }`}
                    >
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* List of Chads */}
                <div className="flex flex-col gap-3">
                  {LEADERBOARD_DATA[activeLeaderboardTab].map((chad) => (
                    <div key={chad.rank} className="flex items-center justify-between text-xs py-1">
                      <div className="flex items-center gap-3">
                        <span className="text-base w-6 h-6 flex items-center justify-center bg-white/5 rounded-full">
                          {chad.avatar}
                        </span>
                        <div>
                          <div className="font-bold text-white">{chad.name}</div>
                          <div className="text-[10px] text-white/40">Rank #{chad.rank}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-solana-green font-bold">{chad.profit}</div>
                        <div className="text-[10px] text-white/40 font-mono">{chad.pct}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/trade" className="text-xs font-bold text-solana-purple flex items-center gap-1.5 hover:underline mt-4 group">
                View all rankings <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* CARD 2: SOCIAL FEED */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6.5 flex flex-col justify-between aspect-square">
              <div>
                <p className="text-solana-purple text-xs font-bold uppercase tracking-wider mb-2">Social Feed</p>
                <h3 className="text-xl font-bold text-white mb-6">discover and follow top traders</h3>
                
                {/* Simulated Social Post */}
                <div className="bg-black/30 border border-white/5 rounded-xl p-4.5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">🧙‍♂️</span>
                    <div>
                      <div className="font-bold text-xs text-white">remusofmars <span className="bg-solana-purple/20 text-solana-purple px-1.5 py-0.5 rounded text-[8px] font-bold uppercase border border-solana-purple/20">Thesis</span></div>
                      <div className="text-[9px] text-white/40">5m ago</div>
                    </div>
                  </div>
                  
                  <p className="text-[11px] text-white/80 leading-relaxed mb-3">
                    &ldquo;GIGA has consolidated for 3 days and liquidity pool is locking. Tapping the support line here, looks ready to launch. Adding 25 SOL to my bag.&rdquo;
                  </p>

                  <div className="flex items-center justify-between border-t border-white/5 pt-2.5 mt-2.5 text-[9px] text-white/50">
                    <span className="text-solana-green font-bold">🟢 Buy 25.0 SOL</span>
                    <span className="font-mono">at $0.034</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4.5 border-t border-white/5 pt-4 text-xs">
                <span className="flex items-center gap-1 text-white/40"><Users className="w-4 h-4" /> 4.2k active chads</span>
              </div>
            </div>

            {/* CARD 3: REAL TIME ALERTS */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6.5 flex flex-col justify-between aspect-square">
              <div>
                <p className="text-solana-purple text-xs font-bold uppercase tracking-wider mb-2">Smart Alerts</p>
                <h3 className="text-xl font-bold text-white mb-6">real time notifications for what the best buy</h3>
                
                {/* Simulated Alert Notification */}
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3 bg-black/40 border border-white/5 p-3.5 rounded-xl relative overflow-hidden group">
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-solana-green" />
                    <span className="text-xl">💪</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-white">GIGA is pumping</span>
                        <span className="text-[9px] text-white/40">9:41 AM</span>
                      </div>
                      <p className="text-[10px] text-white/50 mt-1 leading-snug">
                        50 top leaderboard traders bought $142.9k in the last 15 minutes.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-black/40 border border-white/5 p-3.5 rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-solana-purple" />
                    <span className="text-xl">🪐</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-white">JUP Whale Order</span>
                        <span className="text-[9px] text-white/40">8:12 AM</span>
                      </div>
                      <p className="text-[10px] text-white/50 mt-1 leading-snug">
                        Wallet `8yFg...9A3` swapped 120k USDC for JUP ($100.8k total).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs text-white/50">
                ⭐ Sub-second push alerts on Mobile & Desktop
              </div>
            </div>

          </div>

          {/* LOWER ROW CARDS: PRIVY ONBOARDING, SOLANA COMPLEXITY, APPLE PAY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            
            {/* PRIVY ONBOARDING CARD */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6.5 flex flex-col justify-between aspect-square">
              <div>
                <p className="text-solana-green text-xs font-bold uppercase tracking-wider mb-2">EASY ONBOARDING</p>
                <h3 className="text-xl font-bold text-white mb-6">create an account in an instant</h3>
                <p className="text-xs text-white/60 mb-6 leading-relaxed">
                  Sign in with Apple, Google, or Email. No seed phrase required on setup. Privy creates a secure, self-custodial Solana wallet for you instantly.
                </p>

                <div className="flex flex-col gap-2.5">
                  <button 
                    onClick={handleLogin}
                    className="w-full py-3 px-4 rounded-xl bg-white text-black hover:bg-neutral-200 transition-all font-bold text-xs flex items-center justify-center gap-2.5"
                  >
                    <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39z"/>
                    </svg>
                    Sign in with Apple
                  </button>
                  <button 
                    onClick={handleLogin}
                    className="w-full py-3 px-4 rounded-xl bg-black border border-white/10 hover:bg-neutral-900 transition-all text-white font-bold text-xs flex items-center justify-center gap-2.5"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                    </svg>
                    Sign in with Google
                  </button>
                </div>
              </div>
              <div className="text-[10px] text-white/40 mt-4 text-center">
                Powered by secure, MPC-based Privy protocol.
              </div>
            </div>

            {/* ZERO COMPLEXITY CARD */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6.5 flex flex-col justify-between aspect-square relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-solana-green text-xs font-bold uppercase tracking-wider mb-2">ZERO COMPLEXITY</p>
                <h3 className="text-xl font-bold text-white mb-4">multichain & gasless swaps</h3>
                <p className="text-xs text-white/60 leading-relaxed mb-6">
                  Skip the hassle of gas. Trade native Solana tokens. We route your orders dynamically via Jupiter aggregator for lowest slippage.
                </p>
              </div>

              {/* Overlapping graphics */}
              <div className="relative h-28 w-full flex items-center justify-center gap-4 bg-black/25 rounded-xl border border-white/5 overflow-hidden">
                <div className="flex flex-col items-center">
                  <span className="text-3xl">⚡</span>
                  <span className="text-[10px] font-mono text-white/50 mt-2 font-bold">SOLANA</span>
                </div>
                <div className="w-8 h-[2px] bg-gradient-to-r from-solana-green to-solana-purple rounded-full" />
                <div className="flex flex-col items-center">
                  <span className="text-3xl">🪐</span>
                  <span className="text-[10px] font-mono text-white/50 mt-2 font-bold">JUPITER</span>
                </div>
              </div>

              <div className="text-[10px] font-mono text-white/40 mt-4 text-center">
                Fastest order routing in the industry.
              </div>
            </div>

            {/* ONE CLICK BUY CARD */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-6.5 flex flex-col justify-between aspect-square">
              <div>
                <p className="text-solana-green text-xs font-bold uppercase tracking-wider mb-2">ONE CLICK TO BUY</p>
                <h3 className="text-xl font-bold text-white mb-6">fund with credit card & apple pay</h3>
                <p className="text-xs text-white/60 mb-6 leading-relaxed">
                  Fund your account directly from your debit card or Apple Pay. Convert fiat to USDC instantly and start trading in under a minute.
                </p>

                <div className="bg-[#0c0c16] rounded-xl border border-white/5 p-4 flex flex-col gap-3 font-mono text-[11px]">
                  <div className="flex items-center justify-between text-white/60">
                    <span>Deposit Amount</span>
                    <span className="text-white font-bold">$100.00 USD</span>
                  </div>
                  <div className="flex items-center justify-between text-white/60 border-t border-white/5 pt-2">
                    <span>Estimated USDC</span>
                    <span className="text-solana-green font-bold">99.85 USDC</span>
                  </div>
                  <button className="w-full mt-1.5 py-2.5 rounded-lg bg-neutral-900 border border-white/10 hover:bg-neutral-800 transition-all font-bold text-center text-white flex items-center justify-center gap-1.5">
                     Pay
                  </button>
                </div>
              </div>
              <div className="text-[10px] text-white/40 mt-4 text-center">
                $0 processing fee on your first deposit.
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 4: INTERACTIVE DOTTED ORBIT */}
        <section className="w-full max-w-7xl px-6 py-28 flex flex-col items-center justify-center relative overflow-hidden min-h-[500px]">
          
          {/* Orbital tracks */}
          <div className="orbit-line w-[450px] h-[450px] orbit-rotate-cw" />
          <div className="orbit-line w-[300px] h-[300px] orbit-rotate-ccw" />
          <div className="orbit-line w-[160px] h-[160px]" />

          {/* Central Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black border-[3px] border-solana-purple/50 w-24 h-24 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(153,69,255,0.4)] z-20 hover:scale-110 transition-transform">
            <Image 
              src="/brand-assets/logo/light.png" 
              alt="ChadWallet Logo" 
              width={50} 
              height={50} 
              className="w-12 h-12 object-contain" 
            />
          </div>

          {/* Orbiting Avatar Labels */}
          {orbitAvatars.map((av, idx) => (
            <div 
              key={idx} 
              className={`absolute ${av.position} ${av.size} bg-neutral-900 border border-white/10 hover:border-solana-purple/40 rounded-full flex items-center justify-center shadow-lg cursor-pointer group z-20 hover:scale-125 transition-all`}
            >
              <span className="text-xl">{av.text}</span>
              <span className="absolute bottom-[-22px] left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/10 text-[9px] font-bold text-white px-1.5 py-0.5 rounded whitespace-nowrap">
                {av.label}
              </span>
            </div>
          ))}

          {/* Core Text Content (drawn on top of the orbits) */}
          <div className="relative z-10 text-center max-w-lg mt-6 pointer-events-none">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              a trading app for the rest of us
            </h2>
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed mb-8">
              Join thousands of chads riding the waves of Solana memecoins. Secure, fast, and community-driven.
            </p>
            <div className="pointer-events-auto">
              {authenticated ? (
                <Link
                  href="/trade"
                  className="px-6.5 py-3.5 rounded-xl bg-gradient-to-r from-solana-purple to-indigo-600 hover:from-solana-purple/90 hover:to-indigo-600/90 text-sm font-bold text-white shadow-xl shadow-solana-purple/35 transition-all active:scale-95"
                >
                  Start Trading Now
                </Link>
              ) : (
                <button
                  onClick={handleLogin}
                  className="px-6.5 py-3.5 rounded-xl bg-gradient-to-r from-solana-purple to-indigo-600 hover:from-solana-purple/90 hover:to-indigo-600/90 text-sm font-bold text-white shadow-xl shadow-solana-purple/35 transition-all active:scale-95"
                >
                  Create Your Wallet
                </button>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 5: APP DOWNLOAD STORES */}
        <section id="download" className="w-full bg-[#07070f] border-t border-white/5 py-24 flex flex-col items-center z-20">
          <div className="w-full max-w-5xl px-6 flex flex-col md:flex-row items-center justify-between gap-12">
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-4">get the mobile app</h2>
              <p className="text-sm text-white/50 max-w-md leading-relaxed mb-6">
                Trade on the go with our fully featured Android and iOS native mobile apps. Scan QR code or tap links below to download ChadWallet instantly.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://apps.apple.com/us/app/chadwallet/id6757367474" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all font-medium text-xs active:scale-95"
                >
                  <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39z"/>
                  </svg>
                  Download on App Store
                </a>
                <a 
                  href="https://play.google.com/store/apps/details?id=xyz.chadwallet.www" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all font-medium text-xs active:scale-95"
                >
                  <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M3.609 1.814L13.783 12 3.609 22.186A2.244 2.244 0 0 1 3 20.575V3.425a2.244 2.244 0 0 1 .609-1.611zm11.233 8.683L18.42 8.35a2.237 2.237 0 0 1 0 3.3l-3.578-2.153zM4.685 1.082l10.158 6.108-3.06 3.06L4.685 1.082zm7.098 11.168l3.06 3.06L4.685 22.918l7.098-10.668z"/>
                  </svg>
                  Get it on Google Play
                </a>
              </div>
            </div>

            {/* QR code card placeholder */}
            <div className="bg-[#0a0a14] border border-white/5 rounded-2xl p-6.5 flex flex-col items-center text-center shadow-xl">
              <div className="w-36 h-36 bg-white rounded-xl p-2 flex items-center justify-center relative overflow-hidden">
                {/* QR code mock lines */}
                <div className="absolute inset-0 p-3 flex flex-col justify-between opacity-80 select-none pointer-events-none">
                  <div className="flex justify-between">
                    <div className="w-8 h-8 border-[3px] border-black" />
                    <div className="w-8 h-8 border-[3px] border-black" />
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center gap-1.5 py-2 px-6">
                    <div className="w-full h-2 bg-neutral-900 rounded-sm" />
                    <div className="w-5/6 h-2 bg-neutral-900 rounded-sm" />
                    <div className="w-full h-2 bg-neutral-900 rounded-sm" />
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="w-8 h-8 border-[3px] border-black" />
                    <div className="w-4 h-4 bg-black rounded-sm" />
                  </div>
                </div>
                {/* Small central logo logo */}
                <div className="w-7 h-7 bg-white rounded-md border border-neutral-200 flex items-center justify-center z-10">
                  <Image 
                    src="/brand-assets/logo/light.png" 
                    alt="Logo" 
                    width={16} 
                    height={16} 
                    className="w-4 h-4 object-contain" 
                  />
                </div>
              </div>
              <span className="text-[11px] font-bold text-white/70 mt-4 tracking-wide font-mono uppercase">SCAN TO DOWNLOAD</span>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full bg-[#030307] border-t border-white/5 py-12 px-6 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <Image 
                src="/brand-assets/logo/light.png" 
                alt="ChadWallet Logo" 
                width={28} 
                height={28} 
                className="w-6 h-6 object-contain" 
              />
              <span className="font-extrabold tracking-tight text-white">
                CHAD<span className="text-solana-purple">WALLET</span>
              </span>
            </div>
            <p className="text-xs text-white/40 max-w-xs leading-relaxed">
              Self-custodial social wallet for Solana traders. Your gateway to high-performance memecoin markets.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-12">
            <div className="flex flex-col gap-3 text-xs">
              <span className="font-bold text-white/80">ABOUT</span>
              <a href="#" className="text-white/45 hover:text-white transition-colors">Blog</a>
              <a href="#" className="text-white/45 hover:text-white transition-colors">FAQ</a>
              <a href="#" className="text-white/45 hover:text-white transition-colors">Support</a>
            </div>
            <div className="flex flex-col gap-3 text-xs">
              <span className="font-bold text-white/80">SOCIAL</span>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-white/45 hover:text-white transition-colors">Twitter / X</a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="text-white/45 hover:text-white transition-colors">Discord</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/45 hover:text-white transition-colors">Telegram</a>
            </div>
            <div className="flex flex-col gap-3 text-xs">
              <span className="font-bold text-white/80">LEGAL</span>
              <a href="#" className="text-white/45 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/45 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/35 font-mono">
          <span>&copy; {new Date().getFullYear()} ChadWallet. All rights reserved.</span>
          <span>Powered by Solana Blockchain &amp; Privy.</span>
        </div>
      </footer>

      {/* Bottom Banner */}
      <TokenBanner direction="right" />
    </div>
  );
}

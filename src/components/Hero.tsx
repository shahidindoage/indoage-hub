import React, { useState } from "react";
import { Sparkles, ArrowRight, ArrowUpRight, CheckCircle2, TrendingUp, Users, Target, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const [pipelineType, setPipelineType] = useState<"advertiser" | "publisher">("advertiser");

  const advertiserMetrics = [
    { label: "Target Audience Match", val: "99.4%" },
    { label: "Ad Fraud Protection", val: "100%" },
    { label: "Channel Placements", val: "12,000+" },
    { label: "Average ROAS", val: "6.2x" }
  ];

  const publisherMetrics = [
    { label: "Average CPM Yield", val: "$14.20" },
    { label: "Payout Promptness", val: "99.8%" },
    { label: "Direct Ad Campaigns", val: "76%" },
    { label: "Global Reach Rate", val: "94.5%" }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-mesh-grid"
    >
      {/* Background gradients for epic depth */}
      <div className="absolute top-[-10%] left-[5%] w-[40%] h-[40%] rounded-full bg-emerald-950/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[45%] h-[45%] rounded-full bg-cyan-950/20 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 w-full">
        
        {/* Left Column - Headline & Main CTA */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6" id="hero-headline-group">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-emerald tracking-wide"
            id="hero-badge"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXPERT RISK-FREE MULTI-CHANNEL SCALING</span>
          </motion.div>

          {/* Main Hero Hook */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.1] text-white tracking-tight"
            id="hero-title"
          >
            Elevate Your Brand <br />
            Into The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-emerald-400 text-glow-cyan font-editorial italic font-normal tracking-wide">Digital Spotlight</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl"
            id="hero-desc"
          >
            We merge high-touch creative assets with rigorous performance engineering. IndoAge Hub operates premium cost-per-action integrations to scale metrics that matter.
          </motion.p>

          {/* Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            id="hero-actions"
          >
            <button
              onClick={onOpenConsultation}
              className="group relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-display font-medium text-white overflow-hidden bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 transition-all hover:scale-105 shadow-[0_4px_30px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_40px_rgba(6,182,212,0.5)] active:scale-95"
            >
              <span>GET STARTED TODAY</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <a
              href="#case-studies"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-display font-medium text-gray-300 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all active:scale-95"
            >
              <span>VIEW PORTFOLIOS</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Core Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-8 border-t border-white/5"
            id="hero-trust-rows"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              <span className="text-xs font-mono text-gray-400">99.2% Retention Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
              <span className="text-xs font-mono text-gray-400">12.4B Ad Impressions</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              <span className="text-xs font-mono text-gray-400">Full CPA Audits</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Interactive Pipeline Showcase Box */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end" id="hero-interactive-showcase">
          
          {/* Glassmorphic Pipeline Card container */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[420px] bg-[#0c0c11]/90 rounded-2xl p-6 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-6"
          >
            {/* Toggles */}
            <div className="flex w-full p-1 rounded-xl bg-whitesmoke/5 border border-white/5" id="hero-pipeline-toggle">
              <button
                onClick={() => setPipelineType("advertiser")}
                className={`flex-1 text-center py-2.5 rounded-lg text-xs font-display font-medium transition-all ${
                  pipelineType === "advertiser"
                    ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md shadow-brand-emerald/10 text-glow-emerald"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Advertisers
              </button>
              <button
                onClick={() => setPipelineType("publisher")}
                className={`flex-1 text-center py-2.5 rounded-lg text-xs font-display font-medium transition-all ${
                  pipelineType === "publisher"
                    ? "bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow-md shadow-brand-cyan/10 text-glow-cyan"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Publishers
              </button>
            </div>

            {/* Dynamic Value Prop */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-lg ${pipelineType === 'advertiser' ? 'bg-emerald-500/10 text-brand-emerald' : 'bg-cyan-500/10 text-brand-cyan'}`}>
                  {pipelineType === "advertiser" ? <Target className="w-5 h-5 animate-pulse" /> : <Users className="w-5 h-5 animate-pulse" />}
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  {pipelineType === "advertiser" ? "Performance Bidding" : "Direct Ad Syndicating"}
                </h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                {pipelineType === "advertiser"
                  ? "We target pre-qualified buyer cohorts dynamically across vertical video reels, programmatic native columns, and global search engines."
                  : "We monetize digital real estate directly through high-converting ad integrations, risk-free CPA affiliate programs, and high-CPM programmatic grids."}
              </p>
            </div>

            {/* Simulated Live Analytics Graph Block */}
            <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex flex-col gap-3">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full animate-ping ${pipelineType === 'advertiser' ? 'bg-brand-emerald' : 'bg-brand-cyan'}`} />
                  Live Campaign Index
                </span>
                <span className={`text-[10px] font-mono font-medium ${pipelineType === 'advertiser' ? 'text-brand-emerald' : 'text-brand-cyan'}`}>
                  {pipelineType === "advertiser" ? "Active (CPA Model)" : "Optimized (Sync Mode)"}
                </span>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4">
                {(pipelineType === "advertiser" ? advertiserMetrics : publisherMetrics).map((m) => (
                  <div key={m.label} className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-gray-400 font-sans">{m.label}</span>
                    <span className={`text-lg font-display font-bold ${pipelineType === 'advertiser' ? 'text-brand-emerald' : 'text-brand-cyan'}`}>
                      {m.val}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bar visuals represent live volume */}
              <div className="flex items-end gap-1.5 h-10 pt-2 w-full">
                {[35, 65, 45, 80, 55, 95, 70, 85, 40, 75, 90, 60].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm ${
                      pipelineType === "advertiser" 
                        ? i % 2 === 0 ? "bg-emerald-500/80" : "bg-emerald-600/40"
                        : i % 2 === 0 ? "bg-cyan-500/80" : "bg-cyan-600/40"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className={`w-full py-3 rounded-lg text-xs font-display font-medium transition-all duration-300 flex items-center justify-center gap-2 border ${
                pipelineType === "advertiser"
                  ? "bg-emerald-500/10 hover:bg-emerald-500 text-white hover:text-black border-brand-emerald/30 hover:border-transparent cursor-pointer"
                  : "bg-cyan-500/10 hover:bg-cyan-500 text-white hover:text-black border-brand-cyan/30 hover:border-transparent cursor-pointer"
              }`}
            >
              <span>{pipelineType === "advertiser" ? "Book Free Performance Strategy" : "Apply as Publishing Vendor"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* Graphic Background Rings */}
          <div className="absolute top-[20%] left-[-20px] w-64 h-64 border border-white/5 rounded-full pointer-events-none -z-10" />
          <div className="absolute bottom-[10%] right-[-30px] w-48 h-48 border border-white/5 rounded-full pointer-events-none -z-10" />
        </div>

      </div>
    </section>
  );
}

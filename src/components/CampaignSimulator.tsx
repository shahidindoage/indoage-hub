import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Calculator, Sparkles, SlidersHorizontal, ArrowUpRight, ShieldCheck, Flame, Scale } from "lucide-react";

type VerticalType = "ecommerce" | "saas" | "leadgen" | "app";

interface VerticalConfig {
  name: string;
  defaultSpend: number;
  maxSpend: number;
  minCpa: number;
  maxCpa: number;
  defaultCpa: number;
  cpaImprovementRate: number; // e.g. 0.35 means 35% reduction in CPA
  volumeMultiplier: number;   // e.g. 1.5 means 1.5x conversions
}

export default function CampaignSimulator() {
  const [selectedVertical, setSelectedVertical] = useState<VerticalType>("ecommerce");
  const [monthlySpend, setMonthlySpend] = useState<number>(15000);
  const [currentCpa, setCurrentCpa] = useState<number>(45);

  const verticals: Record<VerticalType, VerticalConfig> = {
    ecommerce: {
      name: "E-Commerce & Brands",
      defaultSpend: 15000,
      maxSpend: 150000,
      minCpa: 15,
      maxCpa: 120,
      defaultCpa: 45,
      cpaImprovementRate: 0.32, // 32% expected CPA reduction
      volumeMultiplier: 1.48
    },
    saas: {
      name: "B2B SaaS Products",
      defaultSpend: 25000,
      maxSpend: 200000,
      minCpa: 30,
      maxCpa: 250,
      defaultCpa: 90,
      cpaImprovementRate: 0.28, // 28% expected CPA reduction
      volumeMultiplier: 1.35
    },
    leadgen: {
      name: "High-Ticket Lead Generation",
      defaultSpend: 10000,
      maxSpend: 120000,
      minCpa: 20,
      maxCpa: 180,
      defaultCpa: 60,
      cpaImprovementRate: 0.38, // 38% expected CPA reduction
      volumeMultiplier: 1.55
    },
    app: {
      name: "Mobile App Installs",
      defaultSpend: 8000,
      maxSpend: 80000,
      minCpa: 2,
      maxCpa: 25,
      defaultCpa: 6,
      cpaImprovementRate: 0.42, // 42% expected CPA reduction
      volumeMultiplier: 1.72
    }
  };

  const currentVerticalConfig = verticals[selectedVertical];

  // Adjust parameters dynamically when client swops verticals
  const handleVerticalChange = (vertical: VerticalType) => {
    setSelectedVertical(vertical);
    setMonthlySpend(verticals[vertical].defaultSpend);
    setCurrentCpa(verticals[vertical].defaultCpa);
  };

  // Perform core ROI predictions and models
  const modelProjections = useMemo(() => {
    const config = currentVerticalConfig;
    const currentConversions = Math.round(monthlySpend / currentCpa) || 1;
    
    // Projected optimize state
    const optimizedCpa = Math.round(currentCpa * (1 - config.cpaImprovementRate) * 10) / 10;
    const optimizedConversions = Math.round((monthlySpend / optimizedCpa) * 1.15); // budget redistribution gain
    const incrementalConversions = optimizedConversions - currentConversions;
    
    const moneySaved = Math.round(monthlySpend * config.cpaImprovementRate);
    const costPerConversionReductionPercent = Math.round(config.cpaImprovementRate * 100);

    let yieldTier = "STABLE ACQUISITION";
    let speedIcon = "🔥";
    if (monthlySpend > 80000) {
      yieldTier = "ENTERPRISE SCALING PIPELINE";
    } else if (monthlySpend > 30000) {
      yieldTier = "RAPID EXPOSURE EXPANSION";
    } else if (monthlySpend > 12000) {
      yieldTier = "ACCELERATED GROWTH TRACK";
    }

    return {
      currentConversions,
      optimizedCpa,
      optimizedConversions,
      incrementalConversions,
      moneySaved,
      costPerConversionReductionPercent,
      yieldTier,
      speedIcon
    };
  }, [selectedVertical, monthlySpend, currentCpa, currentVerticalConfig]);

  return (
    <section className="py-16 relative overflow-hidden bg-gradient-to-b from-[#030303] via-[#0b0c10] to-[#030303] border-t border-white/5" id="roi-simulator-section">
      {/* Light highlights */}
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] rounded-full bg-brand-cyan/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[200px] h-[200px] rounded-full bg-brand-emerald/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-cyan uppercase tracking-widest mb-4">
            <Calculator className="w-4 h-4 text-brand-cyan" />
            LIVE CAMPAIGN SIMULATOR
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight max-w-2xl">
            Model Your Growth:{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-cyan">
              Calculated Yield Engines
            </span>
          </h2>
          <p className="font-sans text-gray-400 text-sm max-w-xl mt-4 leading-relaxed">
            Slide the parameters to model your vertical spend patterns. See the comparative impact of IndoAge Hub's CPA performance engineering instantly.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-8">
          
          {/* Controls Panel (Left Grid) */}
          <div className="lg:col-span-6 flex flex-col gap-6 bg-[#0c0c11]/80 border border-white/10 rounded-3xl p-6 md:p-8 justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                <SlidersHorizontal className="w-4 h-4 text-brand-emerald" />
                <h3 className="font-display font-bold text-sm text-gray-300 uppercase tracking-wide">Input Parameters</h3>
              </div>

              {/* Step 1: Select Vertical */}
              <div className="flex flex-col gap-3 mb-6">
                <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-bold">1. Select Creative Vertical</span>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(verticals) as VerticalType[]).map((vKey) => (
                    <button
                      key={vKey}
                      onClick={() => handleVerticalChange(vKey)}
                      className={`px-3 py-2.5 rounded-xl border text-left text-xs transition-all duration-200 cursor-pointer ${
                        selectedVertical === vKey
                          ? "bg-brand-emerald/10 border-brand-emerald/40 text-white font-semibold"
                          : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10"
                      }`}
                    >
                      {verticals[vKey].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Slider for Spend */}
              <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-bold">2. Monthly Ad Budget</span>
                  <span className="font-mono text-brand-emerald font-black bg-brand-emerald/10 px-2 py-0.5 rounded-md border border-brand-emerald/20">
                    ${monthlySpend.toLocaleString()}
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min={Math.round(currentVerticalConfig.maxSpend * 0.05)}
                    max={currentVerticalConfig.maxSpend}
                    step={Math.round(currentVerticalConfig.maxSpend * 0.05)}
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-emerald focus:outline-none"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-gray-500 mt-2">
                    <span>Min: ${Math.round(currentVerticalConfig.maxSpend * 0.05).toLocaleString()}</span>
                    <span>Max: ${currentVerticalConfig.maxSpend.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Step 3: Slider for CPA */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-bold">3. Current Cost per Acquisition (CPA)</span>
                  <span className="font-mono text-brand-cyan font-black bg-brand-cyan/10 px-2 py-0.5 rounded-md border border-brand-cyan/20">
                    ${currentCpa} CPA
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min={currentVerticalConfig.minCpa}
                    max={currentVerticalConfig.maxCpa}
                    step={1}
                    value={currentCpa}
                    onChange={(e) => setCurrentCpa(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-cyan focus:outline-none"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-gray-500 mt-2">
                    <span>Min: ${currentVerticalConfig.minCpa}</span>
                    <span>Max: ${currentVerticalConfig.maxCpa}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-4 border-t border-white/5 text-[10px] text-gray-500 font-mono mt-4">
              <ShieldCheck className="w-4 h-4 text-brand-emerald shrink-0" />
              <span>Yield modeling estimates calibrated on actual historic client profiles.</span>
            </div>
          </div>

          {/* Results Panel (Right Grid) */}
          <div className="lg:col-span-6 flex flex-col gap-5 justify-between">
            
            {/* Projected Savings Card */}
            <div className="bg-[#0c0c11]/80 border border-white/10 rounded-2xl p-6 relative overflow-hidden flex-1 flex flex-col justify-between">
              
              {/* Dynamic Overlay Flame Indicator */}
              <div className="absolute top-2 right-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-brand-emerald">
                <Flame className="w-4 h-4 animate-bounce" />
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold">PROJECTED CPA EFFICIENCY LIFT</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-4xl md:text-5xl font-display font-black text-white">-{modelProjections.costPerConversionReductionPercent}%</span>
                  <span className="text-xs text-brand-emerald font-mono font-bold uppercase tracking-wide">Target Savings</span>
                </div>
                <p className="font-sans text-xs text-gray-400 leading-relaxed mt-2.5">
                  Our optimization blueprint reduces cost-per-acquisition to {" "}
                  <strong className="text-white">${modelProjections.optimizedCpa}</strong>, maximizing your current marketing dollar performance.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 border-t border-white/5 pt-4">
                <div>
                  <span className="text-[9px] font-mono tracking-wider text-gray-500 uppercase font-semibold">CURRENT CONVERSIONS</span>
                  <p className="text-lg font-display font-black text-gray-400 mt-0.5">{modelProjections.currentConversions} <span className="text-xs font-mono font-medium">/ mo</span></p>
                </div>
                <div>
                  <span className="text-[9px] font-mono tracking-wider text-brand-emerald uppercase font-bold">PROJECTED ATTAINMENT</span>
                  <p className="text-lg font-display font-black text-white mt-0.5">{modelProjections.optimizedConversions} <span className="text-xs font-mono font-medium text-brand-emerald">/ mo</span></p>
                </div>
              </div>
            </div>

            {/* Performance Capitalized Card */}
            <div className="bg-[#0c0c11]/80 border border-white/10 rounded-2xl p-6 relative overflow-hidden flex-1 flex flex-col justify-between">
              
              <div className="absolute top-3 right-4 font-mono text-[9px] bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 px-2 py-0.5 rounded-full">
                {modelProjections.yieldTier}
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold">PROVEN VALUE GAIN OVERHEADS</span>
                
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl md:text-4xl font-display font-black text-brand-emerald">+${modelProjections.moneySaved.toLocaleString()}</span>
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold">/ month recovered</span>
                </div>

                <p className="font-sans text-xs text-gray-300 leading-relaxed mt-2.5">
                  Save budget leakages or scale acquisition results on autopilot! This recovered capital allows you to secure {" "}
                  <strong className="text-white">+{modelProjections.incrementalConversions} Incremental Conversions</strong> with zero extra ad spend.
                </p>
              </div>

              <div className="mt-5 border-t border-white/5 pt-3.5 flex justify-between items-center text-xs">
                <span className="text-[9px] font-mono text-gray-500 uppercase font-semibold flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-brand-cyan" />
                  Efficiency Scaler Rate
                </span>
                <span className="font-mono text-brand-cyan font-bold tracking-wider hover:underline flex items-center gap-1 cursor-pointer">
                  Model Vetted Report <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

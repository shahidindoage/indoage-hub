import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Sparkles, Check, Zap, Eye, BarChart3, Radio } from "lucide-react";

interface ShowcaseTab {
  id: string;
  title: string;
  badge: string;
  headline: string;
  description: string;
  bullets: string[];
  metric: { value: string; label: string };
}

export default function CreativeShowcase() {
  const [activeTabId, setActiveTabId] = useState("short-form");

  const tabs: ShowcaseTab[] = [
    {
      id: "short-form",
      title: "Vertical Video & Hooks",
      badge: "VIRAL ACQUISITION",
      headline: "Engineered to stop the scroll in under 1.5 seconds.",
      description: "We combine high-tempo visual loops, professional type-framing, and psychological curiosity hooks of the highest tier. Every asset is strictly built to convert first, then engage.",
      bullets: [
        "Highly-resonant UGC native hook scripting",
        "Kinetic kinetic typography and fast pacing",
        "Built-in dynamic localized variants"
      ],
      metric: { value: "3.8x", label: "Better Loop-Through Rate" }
    },
    {
      id: "static-ads",
      title: "High-Contrast Statics",
      badge: "INTENT FILTERS",
      headline: "Art-grade static layouts that filter high-AOV buyers.",
      description: "For mature channels and higher average order values, we craft elite, minimalist grid assets. No cheap visual noise. Just crisp Swiss grids, perfect leading, and high-impact messaging.",
      bullets: [
        "Perfect typography pairing & asymmetry",
        "Subtle, expensive-looking visual triggers",
        "Ideal for Pinterest, Meta, and Native hubs"
      ],
      metric: { value: "+46%", label: "Average Order Value Lift" }
    },
    {
      id: "landers",
      title: "Conversion Landing Hubs",
      badge: "OPTIMIZED SPEED",
      headline: "Programmatic speed-honed landers built to command action.",
      description: "Static templates feel sluggish. We build high-throughput, edge-delivered landing experiences styled with pristine layout formulas that load faster than a standard browser session blink.",
      bullets: [
        "Under 500ms Core Web Vitals first paint",
        "Integrated dynamic price-testing arrays",
        "Persuasive bento-style product structures"
      ],
      metric: { value: "5.45%", label: "Average Session-to-Sale Rate" }
    }
  ];

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section className="py-16 relative overflow-hidden bg-gradient-to-b from-[#030303] via-[#09090e] to-[#030303] border-t border-white/5" id="creative-showcase-section">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-brand-emerald/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] rounded-full bg-brand-cyan/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-brand-emerald uppercase tracking-widest mb-4 w-fit">
              <Zap className="w-3.5 h-3.5 text-brand-emerald animate-pulse" />
              AESTHETICS & TELEMETRY
            </span>
            <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight">
              Performance Creative:{" "}
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-cyan">
                Design Vetted for CTR
              </span>
            </h2>
            <p className="font-sans text-gray-400 text-sm mt-4 leading-relaxed">
              Cheap stock images die in the auction. We orchestrate stunning, bespoke brand creative and programmatic assets with strict behavioral telemetry to capture actual engagement.
            </p>
          </div>
          
          {/* Quick Stats Banner */}
          <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 shrink-0">
            <div className="p-2.5 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold block">PRODUCTION SPEED</span>
              <span className="text-lg font-display font-black text-white">48-Hour Sprint Deliveries</span>
            </div>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Block Column (Left - 7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="group relative rounded-3xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/9] shadow-[0_10px_50px_rgba(0,0,0,0.5)]">
              {/* Absolute glass overlays */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[9px] font-mono text-gray-300">
                <span className="w-2 h-2 rounded-full bg-brand-emerald animate-ping" />
                <span>INDOAGE CREATIVE STUDIO PRODUCTION LIVE</span>
              </div>

              {/* Hover gradient tint */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10 pointer-events-none" />

              <img
                src="/src/assets/images/performance_creative_studio_1779444733715.png"
                alt="IndoAge Performance Creative Studio Mockup"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                referrerPolicy="no-referrer"
              />

              {/* Active Tab visual stamp */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-brand-cyan tracking-widest uppercase font-bold">{activeTab.badge}</span>
                  <h4 className="font-display font-bold text-sm md:text-lg text-white mt-1">{activeTab.title} Mockup</h4>
                </div>
                <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 cursor-pointer">
                  <Play className="w-4 h-4 fill-white" />
                </div>
              </div>
            </div>

            {/* Quick selectors row */}
            <div className="grid grid-cols-3 gap-3">
              {tabs.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-4 py-3.5 rounded-2xl text-center border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-brand-emerald/10 border-brand-emerald/40 text-white font-semibold"
                        : "bg-[#0c0c11]/40 border-white/5 text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    <span className="block text-[8px] font-mono tracking-widest text-gray-500 uppercase font-bold mb-1">{tab.badge}</span>
                    <span className="font-display text-xs md:text-sm tracking-tight">{tab.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Copy and interactive benefits (Right - 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTabId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <span className="font-mono text-xs text-brand-emerald font-semibold uppercase tracking-wider block">
                    {activeTab.badge}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight mt-1">
                    {activeTab.headline}
                  </h3>
                  <p className="font-sans text-gray-300 text-xs md:text-sm mt-3 leading-relaxed">
                    {activeTab.description}
                  </p>
                </div>

                {/* Bullets */}
                <div className="flex flex-col gap-2.5 border-y border-white/5 py-4">
                  {activeTab.bullets.map((bullet, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-brand-emerald/10 flex items-center justify-center text-brand-emerald shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Performance stats indicator */}
                <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                  <div className="text-3xl font-display font-black text-white shrink-0">
                    {activeTab.metric.value}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">PROVEN LIFT PERFORMANCE</span>
                    <span className="text-xs font-sans text-gray-300 font-medium">{activeTab.metric.label}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

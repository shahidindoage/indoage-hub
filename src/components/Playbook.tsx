import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Compass, Eye, TrendingUp, Layers, CheckCircle2, ArrowRight } from "lucide-react";

interface PlaybookStage {
  id: string;
  step: string;
  title: string;
  duration: string;
  description: string;
  icon: React.ReactNode;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  visualMock: {
    title: string;
    status: string;
    items: string[];
  };
}

export default function Playbook() {
  const [activeStageId, setActiveStageId] = useState("discovery");

  const stages: PlaybookStage[] = [
    {
      id: "discovery",
      step: "PHASE 01",
      title: "Audience & Semantic Map",
      duration: "Days 1–5",
      description: "We map out high-intent buyer personas and run cross-channel semantic scraping. By identifying precisely where cost-per-action channels are under-served, we establish an immediate blueprint.",
      icon: <Compass className="w-5 h-5 text-brand-emerald" />,
      deliverables: [
        "Semantic Search Engine audit & keyword lists",
        "Competitor CPA loophole assessment reports",
        "Custom audience segment configuration arrays"
      ],
      metrics: [
        { label: "Scraped Entities", value: "140K+" },
        { label: "Loophole Indicators", value: "12 Vetted" }
      ],
      visualMock: {
        title: "Semantic Signal Scraping Engine",
        status: "METADATA SYNCHRONIZED",
        items: [
          "[Active] Keyword Intent Clustered: 'Alternative high-AOV premium'",
          "[Vetted] Target CPA threshold optimized: < $24",
          "[Locked] High-density lookalikes synced to Facebook/Google Ad nodes"
        ]
      }
    },
    {
      id: "adblitz",
      step: "PHASE 02",
      title: "Immersive Creative & Hook Testing",
      duration: "Days 6–12",
      description: "We engineer short-form hooks, programmatic landers, and premium static assets that grab consumer attention within the first 1.8 seconds. Dynamic testing eliminates high-cost underperforming creators.",
      icon: <Eye className="w-5 h-5 text-brand-cyan" />,
      deliverables: [
        "15+ High-impact Short Creative asset hooks",
        "Hyper-responsive mobile-first landing pages",
        "Uncompromising typographic and layout assets"
      ],
      metrics: [
        { label: "Initial Hook Ratio", value: "48.2% Avg" },
        { label: "Average Production", value: "48h Sprint" }
      ],
      visualMock: {
        title: "Dynamic Hook Distribution Matrix",
        status: "ACTIVE TESTING PIPELINE",
        items: [
          "[Hook A] High-contrast, Mono serif typography + cinematic framing -> 6.8% CTR",
          "[Hook B] Minimalist bento grid mockup showcase layout -> 5.1% CTR",
          "[Hook C] Motion timeline split-screen direct consumer value prop -> 4.4% CTR"
        ]
      }
    },
    {
      id: "affiliates",
      step: "PHASE 03",
      title: "CPA Programmatic Affiliate Scale",
      duration: "Days 13–20",
      description: "We orchestrate our elite private affiliate networks to amplify the winning creative campaigns. Instead of paying for empty clicks, you scale strictly on verified acquisitions.",
      icon: <Layers className="w-5 h-5 text-brand-emerald" />,
      deliverables: [
        "Exclusive routing to private CPA affiliates",
        "Pixel verification and conversion sync integrations",
        "Automated anti-fraud filtering routines"
      ],
      metrics: [
        { label: "Active Affiliate Nodes", value: "340+ Vetted" },
        { label: "Conversion Lift", value: "112% Scale" }
      ],
      visualMock: {
        title: "CPA Routing Engine Pipeline",
        status: "ROUTING PROTOCOLS ON-NET",
        items: [
          "Private Channel 12: E-commerce performance affiliates [Dispatched]",
          "Private Channel 44: Programmatic search retargeting nodes [Active]",
          "Integrity Filter: Automated double-conversion trigger checked [Verified]"
        ]
      }
    },
    {
      id: "flywheel",
      step: "PHASE 04",
      title: "Performance Optimization Loop",
      duration: "Continuous",
      description: "Winning configurations are locked and capitalized. We scale budgets programmatically using automated bid safeguards to target maximum yields, recycling revenue directly into wider category captures.",
      icon: <TrendingUp className="w-5 h-5 text-brand-cyan" />,
      deliverables: [
        "Continuous performance audit reports",
        "Algorithmic budget scale matrices",
        "Next-generation category capture roadmap"
      ],
      metrics: [
        { label: "Weekly Growth Rate", value: "14.2% MoM" },
        { label: "Scale Safeguard", value: "+400% Max" }
      ],
      visualMock: {
        title: "Programmatic Bid Guard Controller",
        status: "SAFEGUARDS SECURED",
        items: [
          "Constraint checked: Conversion CPA < $28.00 -> Proceed scaling",
          "Automatic Budget Shift: Triggered allocation increase +35% to Hub A",
          "Anomaly Alert: Invalid traffic filter active -> 0.00% fraud rate detected"
        ]
      }
    }
  ];

  const currentStage = stages.find((s) => s.id === activeStageId) || stages[0];

  return (
    <section className="py-16 relative overflow-hidden bg-gradient-to-b from-[#030303] via-[#08080c] to-[#030303] border-t border-white/5" id="playbook-section">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-brand-emerald/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-emerald uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4 text-brand-emerald animate-pulse" />
            ENGINEERED GROWTH BLUEPRINT
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight max-w-2xl">
            Our Strategic Playbook:{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-cyan">
              High-Yield Campaigns
            </span>
          </h2>
          <p className="font-sans text-gray-400 text-sm max-w-lg mt-4 leading-relaxed">
            We abandon passive agency retainers. Here is our direct, auditable four-stage blueprint designed for rapid and sustained consumer acquisition.
          </p>
        </div>

        {/* Playbook Shell Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Selector Column (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {stages.map((stage) => {
              const isActive = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                    isActive
                      ? "bg-white/5 border-emerald-500/30 shadow-[0_4px_30px_rgba(16,185,129,0.05)]"
                      : "bg-[#0c0c11]/40 border-white/5 hover:bg-white/5 hover:border-white/10"
                  }`}
                  id={`playbook-stage-btn-${stage.id}`}
                >
                  {/* Active highlight side line */}
                  {isActive && (
                    <motion.div
                      layoutId="activePlaybookBorder"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-emerald to-brand-cyan"
                    />
                  )}

                  <div className="flex gap-4 items-center">
                    <div className={`p-3 rounded-xl border transition-all duration-300 ${
                      isActive ? "bg-brand-emerald/10 border-brand-emerald/30 text-brand-emerald" : "bg-white/5 border-white/5 text-gray-400"
                    }`}>
                      {stage.icon}
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-mono tracking-widest text-gray-500 font-semibold">{stage.step}</span>
                        <span className="text-[10px] font-mono text-brand-cyan bg-brand-cyan/5 border border-brand-cyan/20 px-2 py-0.5 rounded-md">{stage.duration}</span>
                      </div>
                      <h4 className="font-display font-bold text-sm text-white group-hover:text-white transition-colors">{stage.title}</h4>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Card Presentation (Right) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStageId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glow-card bg-[#0c0c12]/80 border border-white/10 rounded-3xl p-6 md:p-8 relative overflow-hidden flex flex-col gap-6"
                id="playbook-stage-detail"
              >
                {/* Active Highlight Orb */}
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-brand-emerald/10 blur-xl" />

                {/* Detailed Header */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-brand-emerald font-bold tracking-widest">{currentStage.step}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs font-mono text-gray-400">{currentStage.duration}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight">
                    {currentStage.title}
                  </h3>
                  <p className="font-sans text-gray-300 text-xs md:text-sm leading-relaxed mt-2">
                    {currentStage.description}
                  </p>
                </div>

                {/* Numeric Performance metrics widgets */}
                <div className="grid grid-cols-2 gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                  {currentStage.metrics.map((metric, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase font-semibold">{metric.label}</span>
                      <span className="text-xl font-display font-black text-white mt-1">{metric.value}</span>
                    </div>
                  ))}
                </div>

                {/* Primary Deliverables */}
                <div className="flex flex-col gap-3">
                  <h5 className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold">Key Tactical Deliverables</h5>
                  <ul className="flex flex-col gap-2.5">
                    {currentStage.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-3 text-xs text-gray-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Mock Console */}
                <div className="border border-white/5 bg-black/60 rounded-2xl p-4 font-mono text-[10px] leading-relaxed flex flex-col gap-2.5">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-gray-400 flex items-center gap-1.5 font-bold">
                      <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-ping" />
                      {currentStage.visualMock.title}
                    </span>
                    <span className="text-brand-emerald opacity-80">{currentStage.visualMock.status}</span>
                  </div>
                  <div className="flex flex-col gap-1.5 text-gray-400">
                    {currentStage.visualMock.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-2">
                        <span className="text-brand-cyan select-none">&gt;</span>
                        <p className="text-left font-mono">{item}</p>
                      </div>
                    ))}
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

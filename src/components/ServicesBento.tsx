import React, { useState } from "react";
import * as Icons from "lucide-react";
import { servicesData } from "../data";
import { Service } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function ServicesBento() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  // Dynamic Lucide Icon picker helper
  const renderIcon = (iconName: string) => {
    // Falls back to Sparkles if not found
    const IconComponent = (Icons as any)[iconName] || Icons.Sparkles;
    return <IconComponent className="w-5 h-5" />;
  };

  const handleToggleService = (id: string) => {
    if (activeServiceId === id) {
      setActiveServiceId(null); // fold if already open
    } else {
      setActiveServiceId(id);
    }
  };

  return (
    <section id="services" className="relative py-16 bg-[#030303] overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-[10%] right-[5%] w-[30%] h-[30%] rounded-full bg-cyan-950/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[35%] h-[35%] rounded-full bg-emerald-950/25 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Module title header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="text-left max-w-2xl">
            <span className="text-xs font-mono font-bold text-brand-cyan tracking-widest uppercase flex items-center gap-1.5 mb-3">
              <span className="w-2 h-2 bg-brand-cyan rounded-full animate-ping" />
              OUR FLAGGED CAPABILITIES
            </span>
            <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight mb-4">
              Infinite Media Pipelines, <br />
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-emerald-400 text-glow-emerald">Zero Waste Metrics</span>
            </h2>
            <p className="font-sans text-gray-400 text-sm leading-relaxed max-w-md">
              We replace standard administrative routines with agile performance setups. Click on any discipline to reveal our full tactical approach.
            </p>
          </div>
          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs font-display font-bold text-black bg-brand-emerald hover:bg-emerald-400 transition-all hover:scale-105"
            >
              <span>DISCUSS YOUR OBJECTIVE</span>
              <Icons.ArrowUpRight className="w-4 h-4 text-black" />
            </a>
          </div>
        </div>

        {/* Bento-style Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6" id="services-bento-grid">
          {servicesData.map((service, index) => {
            const isActive = activeServiceId === service.id;
            // First 2 items span 3 columns on medium screens; next 2 span 2; last 2 span 4/2
            let colSpanClasses = "md:col-span-3";
            if (index === 2) colSpanClasses = "md:col-span-2";
            if (index === 3) colSpanClasses = "md:col-span-4";
            if (index === 4) colSpanClasses = "md:col-span-4";
            if (index === 5) colSpanClasses = "md:col-span-2";

            return (
              <div
                key={service.id}
                id={`service-${service.id}`}
                className={`glow-card bg-[#0b0c10]/80 rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${colSpanClasses} ${
                  isActive 
                    ? "border-brand-emerald/70 bg-[#0d0f14]/90 shadow-[0_4px_30px_rgba(16,185,129,0.1)]" 
                    : "border-white/5 hover:border-white/15"
                }`}
                onClick={() => handleToggleService(service.id)}
              >
                {/* Upper row: icon & metrics pill */}
                <div className="flex justify-between items-center mb-6">
                  <div className={`p-3 rounded-xl scale-95 transition-all duration-300 ${isActive ? 'bg-brand-emerald text-black shadow-md shadow-brand-emerald/20' : 'bg-white/5 text-brand-cyan border border-white/5'}`}>
                    {renderIcon(service.icon)}
                  </div>
                  <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold ${isActive ? 'bg-brand-emerald/20 text-brand-emerald' : 'bg-white/5 text-gray-400 border border-white/5'}`}>
                    {service.metrics}
                  </span>
                </div>

                {/* Core Text content */}
                <div className="text-left mb-6">
                  <h3 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2 hover:text-brand-emerald transition-colors">
                    {service.title}
                    {isActive ? (
                      <Icons.ChevronUp className="w-4 h-4 text-brand-emerald" />
                    ) : (
                      <Icons.ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-white" />
                    )}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Dynamic Expansion Area */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-left border-t border-white/5 pt-4 mt-2 overflow-hidden flex flex-col gap-4"
                    >
                      <p className="text-xs text-gray-300 leading-relaxed font-sans">
                        {service.longDesc}
                      </p>

                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest font-semibold flex items-center gap-1">
                          <Icons.Sparkles className="w-3 h-3 text-brand-cyan" /> Core Pillars:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.pillars.map((p) => (
                            <span 
                              key={p} 
                              className="text-[10px] font-sans px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5 shadow-sm"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Micro indicator footer */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-gray-500 font-sans text-[10px]">
                  <span>CATEGORIES: {service.category.toUpperCase()}</span>
                  <span className="group-hover:text-white transition-colors">
                    {isActive ? "CLOSE BRIEF" : "EXPAND STUDY >>"}
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

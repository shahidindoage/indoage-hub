import React, { useState } from "react";
import { caseStudiesData } from "../data";
import { CaseStudy } from "../types";
import { SlidersHorizontal, Sparkles, X, CheckSquare, TrendingUp, HelpCircle, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const categories = ["All", "Paid Acquisition", "SEO & Lead Gen", "Paid Social"];

  const filteredStudies = activeCategory === "All"
    ? caseStudiesData
    : caseStudiesData.filter(study => study.category === activeCategory);

  return (
    <section id="case-studies" className="relative py-16 bg-[#050508] overflow-hidden">
      {/* Dynamic Background Highlights */}
      <div className="absolute top-[40%] left-[-10%] w-[35%] h-[35%] rounded-full bg-emerald-950/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-cyan-950/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs font-mono font-bold text-brand-emerald tracking-widest uppercase flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-brand-emerald" />
            REALIZED PORTFOLIO RECORDS
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Our Work, Your Scale, <br />
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-emerald">Vetted Success Stories</span>
          </h2>
          <p className="font-sans text-gray-400 text-sm leading-relaxed">
            We don't buy empty attention. We design integrated brand stories that convert. View actual accounts scaled dynamically below.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="case-study-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-display font-medium text-xs transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-brand-emerald text-black border-transparent shadow-[0_4px_20px_rgba(16,185,129,0.25)] font-semibold"
                  : "bg-white/5 text-gray-400 border-white/5 hover:border-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grids */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="case-story-grid">
          {filteredStudies.map((study, i) => (
            <motion.div
              layout
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#0b0c10]/70 rounded-2xl overflow-hidden border border-white/5 hover:border-brand-emerald/30 transition-all duration-500 flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.1)] cursor-pointer"
              onClick={() => setSelectedStudy(study)}
            >
              {/* Card Image banner */}
              <div className="relative h-56 overflow-hidden bg-black/50 shrink-0">
                <img
                  src={study.image}
                  alt={study.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                {/* Floating Tag Overlay */}
                <div className="absolute top-4 left-4 bg-[#050508]/80 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-full text-[10px] font-mono tracking-wider text-brand-emerald uppercase">
                  {study.category}
                </div>
                {/* Visual Glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent opacity-90" />
              </div>

              {/* Card Content body */}
              <div className="p-6 flex flex-col justify-between flex-1 text-left">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">
                    {study.client}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-emerald transition-colors leading-snug">
                    {study.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed mt-2 line-clamp-3">
                    {study.summary}
                  </p>
                </div>

                {/* Key Metrics block */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-mono text-gray-500 tracking-widest">{study.metricLabel}</span>
                    <span className="text-xl font-display font-extrabold text-brand-emerald text-glow-emerald">
                      {study.metricValue}
                    </span>
                  </div>
                  <span className="text-xs font-display font-semibold text-brand-cyan group-hover:underline flex items-center gap-1">
                    EXPLORE DATA &rarr;
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* High-End Details Modal Overlay */}
        <AnimatePresence>
          {selectedStudy && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedStudy(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              />

              {/* Dialog panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-[#0b0c10]/95 border border-white/15 w-full max-w-2xl rounded-2xl p-6 md:p-8 overflow-y-auto max-h-[85vh] shadow-[0_25px_60px_rgba(0,0,0,0.8)] z-10 text-left"
              >
                {/* Modal close */}
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                  id="case-modal-close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Category & client header */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/30 uppercase tracking-widest font-semibold">
                    {selectedStudy.category}
                  </span>
                  <span className="text-xs font-mono text-gray-400">
                    Client Partner: {selectedStudy.client}
                  </span>
                </div>

                {/* Main Heading title */}
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white mb-6 leading-tight">
                  {selectedStudy.title}
                </h3>

                {/* Results Highlight Banner */}
                <div className="p-4 rounded-xl bg-[#0d1512] border border-brand-emerald/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-brand-emerald animate-pulse" />
                    <span className="font-display font-bold text-sm text-white">QUANTIFIED OUTCOME SOURCED</span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-brand-emerald text-glow-emerald">
                    {selectedStudy.metricValue} ({selectedStudy.metricLabel})
                  </span>
                </div>

                {/* Split Context */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs uppercase tracking-widest font-mono text-gray-500 font-bold flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-gray-500" />
                      The Corporate Challenge:
                    </h4>
                    <p className="font-sans text-xs text-gray-300 leading-relaxed">
                      {selectedStudy.challenge}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs uppercase tracking-widest font-mono text-gray-500 font-bold flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-brand-emerald" />
                      Our Custom Solution:
                    </h4>
                    <p className="font-sans text-xs text-gray-300 leading-relaxed">
                      {selectedStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Vetted results list */}
                <div className="border-t border-white/10 pt-6">
                  <h4 className="text-xs uppercase tracking-widest font-mono text-brand-cyan mb-4 font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Audited Sprint Analytics Yield:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedStudy.results.map((res, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-2.5 rounded-lg bg-white/5 border border-white/5">
                        <CheckSquare className="w-4 h-4 text-brand-emerald mt-0.5 shrink-0" />
                        <span className="font-sans text-xs text-gray-200">
                          {res}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal footprint info */}
                <div className="mt-8 border-t border-white/5 pt-4 text-center">
                  <p className="font-mono text-[9px] text-[#555] tracking-widest">
                    SYSTEM AUDIT REPORT #IAH-{selectedStudy.id.toUpperCase()}-2026
                  </p>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

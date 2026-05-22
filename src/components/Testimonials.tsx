import React, { useState } from "react";
import { testimonialsData } from "../data";
import { Quote, Star, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section id="testimonials" className="relative py-16 bg-[#030303] overflow-hidden">
      {/* Absolute positioning background blur widgets */}
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-brand-cyan/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35%] h-[35%] bg-brand-emerald/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Module Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-xl">
            <span className="text-xs font-mono font-bold text-brand-cyan tracking-widest uppercase flex items-center gap-1.5 mb-3">
              <MessageSquare className="w-4 h-4 text-brand-cyan animate-pulse" />
              VALIDATED PARTNER DIGEST
            </span>
            <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight">
              Client Feedback, <br />
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-emerald">Realized In Direct Growth</span>
            </h2>
          </div>
          <p className="font-sans text-gray-400 text-sm leading-relaxed max-w-sm text-left md:text-right">
            We partner with ambitious global marketing leagues determined to crush CAC metrics and establish permanent organic search assets.
          </p>
        </div>

        {/* Highlight Quote Layout + Mini Slider Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="testimonial-interactive-block">
          
          {/* Main testimonial details preview on Left */}
          <div className="lg:col-span-8 bg-[#0c0c11]/80 rounded-3xl p-8 md:p-10 border border-white/5 relative shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
            {/* Absolute quote icon watermark */}
            <Quote className="absolute -top-4 -left-4 w-20 h-20 text-white/5 pointer-events-none" />

            <div className="flex flex-col gap-6 text-left" id="testimonial-detail-viewer">
              {/* Star Rating group */}
              <div className="flex items-center gap-1">
                {Array.from({ length: testimonialsData[activeIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              {/* Verified Quote text block spacing */}
              <p className="font-sans text-lg md:text-xl font-light text-gray-200 leading-relaxed italic">
                "{testimonialsData[activeIdx].quote}"
              </p>

              {/* Author information profiling */}
              <div className="flex items-center gap-4 mt-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-emerald/30 bg-black">
                  <img
                    src={testimonialsData[activeIdx].avatar}
                    alt={testimonialsData[activeIdx].name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white">
                    {testimonialsData[activeIdx].name}
                  </h4>
                  <p className="font-sans text-xs text-gray-400">
                    {testimonialsData[activeIdx].role} at <strong className="text-brand-cyan">{testimonialsData[activeIdx].company}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick list togglers on Right */}
          <div className="lg:col-span-4 flex flex-col gap-4" id="testimonial-sidebar-selectors">
            {testimonialsData.map((t, index) => (
              <button
                key={t.name}
                onClick={() => setActiveIdx(index)}
                className={`w-full p-4 rounded-2xl border text-left flex items-center gap-4 transition-all duration-300 ${
                  activeIdx === index
                    ? "bg-gradient-to-r from-emerald-950/20 to-black/80 border-brand-emerald/40 shadow-md"
                    : "bg-[#0b0c10]/40 border-white/5 hover:border-white/10 hover:bg-[#0b0c10]/70"
                }`}
              >
                <div className={`w-10 h-10 rounded-full overflow-hidden border transition-all ${activeIdx === index ? 'border-brand-emerald' : 'border-white/10 opacity-75'}`}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 overflow-hidden">
                  <h4 className={`font-display text-sm font-bold truncate ${activeIdx === index ? 'text-brand-emerald' : 'text-white'}`}>
                    {t.name}
                  </h4>
                  <p className="font-sans text-[11px] text-gray-400 truncate">
                    {t.role}, {t.company}
                  </p>
                </div>
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

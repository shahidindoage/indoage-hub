import React, { useState } from "react";
import { faqsData } from "../data";
import { Plus, Minus, HelpCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const handleToggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-16 bg-[#030303] overflow-hidden">
      {/* Visual neon background accents */}
      <div className="absolute top-[30%] left-[-10%] w-[35%] h-[35%] bg-emerald-950/20 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35%] h-[35%] bg-cyan-950/20 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        
        {/* Module Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs font-mono font-bold text-brand-cyan tracking-widest uppercase flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-brand-cyan animate-pulse" />
            AGENCY DISPATCH FAQ
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Frequently Asked <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-emerald">Questions</span>
          </h2>
          <p className="font-sans text-gray-400 text-sm leading-relaxed">
            Need clarity on our CPA structures, onboarding timelines, or security policies? Speak with our technical director at any time.
          </p>
        </div>

        {/* FAQs Accordion Column */}
        <div className="flex flex-col gap-4" id="faq-accordions-group">
          {faqsData.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className={`transition-all duration-300 rounded-2xl border ${
                  isOpen
                    ? "bg-[#0b0c10]/90 border-brand-emerald/40 shadow-lg shadow-brand-emerald/5"
                    : "bg-[#0b0c10]/40 border-white/5 hover:border-white/10 hover:bg-[#0b0c10]/70"
                }`}
              >
                {/* Accordion trigger line */}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left text-white cursor-pointer"
                  id={`faq-btn-${index}`}
                >
                  <span className="font-display font-bold text-sm md:text-base pr-4">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-lg shrink-0 transition-all ${isOpen ? 'bg-brand-emerald text-black' : 'bg-white/5 text-gray-400 border border-white/5'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated disclosure */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/5 text-left">
                        <p className="font-sans text-xs text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                        
                        {/* Categorization footnote indicators */}
                        <div className="mt-4 flex items-center gap-2">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-md border border-brand-cyan/20">
                            TAGS: {faq.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

        {/* Dynamic Consultation CTA below FAQs */}
        <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4" id="faq-direct-prompt">
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <AlertCircle className="w-5 h-5 text-brand-cyan font-semibold" />
            <p className="font-sans text-xs text-gray-300">
              Have specific programmatic questions regarding ad bidding loops?
            </p>
          </div>
          <a
            href="#contact"
            className="text-xs text-brand-emerald font-display font-bold uppercase tracking-wider hover:underline flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            Ask directly &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}

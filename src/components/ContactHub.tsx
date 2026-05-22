import React, { useState } from "react";
import { officesData } from "../data";
import { Office } from "../types";
import { Mail, Phone, MapPin, Clock, Sparkles, Send, CheckCircle2, ChevronRight, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactHub() {
  const [selectedOffice, setSelectedOffice] = useState<Office>(officesData[0]);
  
  // Contact Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("$10,000 - $25,000 / Mo");
  const [serviceNeed, setServiceNeed] = useState("Social Media Blitz");
  const [message, setMessage] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const budgetOptions = [
    "Under $5,000 / Mo",
    "$5,000 - $10,000 / Mo",
    "$10,000 - $25,000 / Mo",
    "$25,000 - $100,000 / Mo",
    "$100,000+ Enterprise Scaling / Mo"
  ];

  const serviceNeedsOptions = [
    "Social Media Blitz",
    "Performance Affiliate (CPA Model)",
    "Precision SEO & Content Engines",
    "Programmatic Outbound Bids",
    "High-Yield Lead Generation",
    "Comprehensive Brand Suite Audits"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    
    // Simulate real database integration response
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      // reset states
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-16 bg-[#050508] overflow-hidden border-t border-white/5">
      {/* Decorative cyber shapes */}
      <div className="absolute top-[20%] right-[10%] w-[40%] h-[30%] bg-emerald-950/20 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[25%] left-[-5%] w-[40%] h-[30%] bg-cyan-950/20 blur-[125px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Module Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs font-mono font-bold text-brand-emerald tracking-widest uppercase flex items-center gap-1.5 animate-pulse">
            <Sliders className="w-4 h-4 text-brand-emerald" />
            ELITE INBOUND HUB
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Initiate Your Brand <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-cyan">Scaling Journey</span>
          </h2>
          <p className="font-sans text-gray-400 text-sm leading-relaxed">
            Fill our secure client onboarding matrix. Our account directors coordinate direct audit briefings in under 12 hours.
          </p>
        </div>

        {/* Form and Map Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-split-grid">
          
          {/* Left Side Column - Interactive Office Explorer Grid */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="office-explorer">
            <h3 className="font-display font-bold text-xl text-white mb-2 text-left">
              Global Headquarters & Coordinates
            </h3>

            {/* City selectors row */}
            {/* <div className="flex flex-wrap gap-2 p-1 bg-white/5 border border-white/5 rounded-xl" id="office-cities-tabs">
              {officesData.map((office) => (
                <button
                  key={office.city}
                  onClick={() => setSelectedOffice(office)}
                  className={`flex-1 min-w-[90px] text-center py-2.5 rounded-lg text-xs font-display font-medium transition-all ${
                    selectedOffice.city === office.city
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md text-glow-emerald"
                      : "text-gray-400 hover:text-white"
                  }`}
                  id={`office-city-btn-${office.city}`}
                >
                  {office.city}
                </button>
              ))}
            </div> */}

            {/* Active office metadata card */}
            <div className="glow-card bg-[#0b0c10]/90 rounded-2xl p-6 border border-white/5 flex flex-col gap-5 text-left transition-all duration-300">
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <span className="text-xs font-mono text-brand-cyan font-semibold">
                  {selectedOffice.country.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono text-gray-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-brand-emerald rounded-full animate-ping" />
                  Office Secure Inbound
                </span>
              </div>

              {/* Specific metadata blocks */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Physical Address</span>
                  <p className="font-sans text-xs text-gray-200 leading-relaxed font-light">{selectedOffice.address}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Dial Hub</span>
                    <a href={`tel:${selectedOffice.phone}`} className="font-sans text-xs text-gray-200 hover:text-brand-cyan transition-colors">{selectedOffice.phone}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5 flex-1 overflow-hidden">
                    <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Secure Mail</span>
                    <a href={`mailto:${selectedOffice.email}`} className="font-sans text-xs text-gray-200 hover:text-brand-emerald transition-colors truncate">{selectedOffice.email}</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-3 border-t border-white/5">
                <Clock className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Business Hours</span>
                  <p className="font-sans text-xs text-gray-300 font-light">{selectedOffice.hours}</p>
                </div>
              </div>

            </div>

            {/* Custom Vector map replacement mock rendering */}
            <div className="w-full h-44 rounded-2xl bg-black/40 border border-white/5 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-mesh-grid opacity-20 pointer-events-none" />
              <div className="absolute top-[30%] left-[45%] w-3 h-3 bg-brand-emerald rounded-full animate-ping pointer-events-none" />
              <div className="absolute top-[30%] left-[45%] w-2 h-2 bg-brand-emerald rounded-full pointer-events-none" />
              
              <div className="absolute top-[50%] left-[10%] w-1.5 h-1.5 bg-brand-cyan rounded-full opacity-60 pointer-events-none" />
              <div className="absolute top-[60%] right-[15%] w-1.5 h-1.5 bg-brand-cyan rounded-full opacity-60 pointer-events-none" />

              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest relative z-10 text-center">
                VIRTUAL TERMINAL LINK CONNECTED <br />
                <span className="text-brand-emerald text-glow-emerald font-semibold">{selectedOffice.city.toUpperCase()} NODE LIVE</span>
              </p>
            </div>
          </div>

          {/* Right Side Column - Live form submit block */}
          <div className="lg:col-span-7" id="contact-form-container">
            <div className="bg-[#0b0c10]/50 rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl relative">
              
              <AnimatePresence>
                {formSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-16 text-center gap-4"
                    id="contact-form-success"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/30 flex items-center justify-center mb-2">
                      <CheckCircle2 className="w-10 h-10 animate-bounce" />
                    </div>
                    <span className="text-xs font-mono text-brand-emerald uppercase tracking-widest font-bold">
                      SECURING PROCESS COMMITTED
                    </span>
                    <h4 className="font-display font-bold text-2xl text-white">
                      Consultation Successfully Logged!
                    </h4>
                    <p className="font-sans text-xs text-gray-300 leading-relaxed max-w-sm">
                      Our performance advisors configured your request. We've routed it to <strong className="text-white">Vikram Malhotra's</strong> direct pipeline queue.
                    </p>
                    <button
                      onClick={() => setFormSuccess(false)}
                      className="mt-6 px-6 py-2.5 rounded-full text-xs font-display font-bold text-gray-400 hover:text-white bg-white/5 border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                    >
                      LOG ANOTHER FREE STRATEGY
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left" id="lead-form-grid">
                    
                    {/* Header inline indication */}
                    <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                      <Sparkles className="w-4 h-4 text-brand-emerald" />
                      <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">Briefing Requirement Form</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-input-name" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Your Full Name *</label>
                        <input
                          id="form-input-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. John"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 focus:border-brand-emerald/60 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-input-email" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Business Email Address *</label>
                        <input
                          id="form-input-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. john@gmail.com"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 focus:border-brand-emerald/60 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Service Need Select menu */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-input-service" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Primary Capability Need</label>
                        <select
                          id="form-input-service"
                          value={serviceNeed}
                          onChange={(e) => setServiceNeed(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans cursor-pointer"
                        >
                          {serviceNeedsOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-neutral-900 text-xs">{opt}</option>
                          ))}
                        </select>
                      </div>

                      {/* Budget Selector selector */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-input-budget" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Anticipated Ad Budget / Mo</label>
                        <select
                          id="form-input-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans cursor-pointer"
                        >
                          {budgetOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-neutral-900 text-xs">{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message input */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-input-message" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Campaign Notes & Project Challenges *</label>
                      <textarea
                        id="form-input-message"
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Elaborate on current acquisition metrics or channels you wish to test..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 focus:border-brand-emerald/60 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans resize-none"
                      />
                    </div>

                    {/* Submit layout line button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-xs font-display font-bold text-white overflow-hidden bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 transition-all active:scale-95 shadow-[0_4px_20px_rgba(16,185,129,0.2)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-2"
                      id="lead-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                          <span>ROUTING BRIEF...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>REQUEST FREE CAMPAIGN STRATEGY</span>
                        </>
                      )}
                    </button>

                    <p className="font-sans text-[10px] text-gray-500 leading-relaxed text-center pt-2">
                      🔒 Your corporate insights are guarded beneath secure database loops. By submitting, you approve routing to vetted IndoAge digital planners.
                    </p>

                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

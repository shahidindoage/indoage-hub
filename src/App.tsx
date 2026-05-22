import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import ServicesBento from "./components/ServicesBento";
import Playbook from "./components/Playbook";
import CreativeShowcase from "./components/CreativeShowcase";
import CaseStudies from "./components/CaseStudies";
import CampaignSimulator from "./components/CampaignSimulator";
import Testimonials from "./components/Testimonials";
import Team from "./components/Team";
import Faq from "./components/Faq";
import ContactHub from "./components/ContactHub";
import Footer from "./components/Footer";
import { X, Sparkles, Clock, Calendar, CheckSquare, Shield, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("10:00 AM - 11:00 AM (IST)");
  const [extraNotes, setExtraNotes] = useState("");
  const [isModalSubmitting, setIsModalSubmitting] = useState(false);
  const [modalSubmitSuccess, setModalSubmitSuccess] = useState(false);

  const timeslots = [
    "09:00 AM - 10:00 AM (IST)",
    "11:00 AM - 12:00 PM (IST)",
    "02:00 PM - 03:00 PM (IST)",
    "04:30 PM - 05:30 PM (IST)",
    "Custom Slot (Requested)"
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !selectedDate) return;

    setIsModalSubmitting(true);
    setTimeout(() => {
      setIsModalSubmitting(false);
      setModalSubmitSuccess(true);
      
      // Cleanup inputs
      setCompanyName("");
      setWebsiteUrl("");
      setSelectedDate("");
      setExtraNotes("");
    }, 1500);
  };

  const resetAllFormStates = () => {
    setIsConsultationOpen(false);
    setModalSubmitSuccess(false);
  };

  return (
    <div className="relative bg-[#030303] text-gray-100 min-h-screen overflow-x-hidden selection:bg-brand-emerald selection:text-black">
      
      {/* Absolute Header Navigation */}
      <Header onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Hero Block Section */}
      <Hero onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Realized Metrics Highlights Section */}
      <Metrics />

      {/* Core Specialties Bento Layout */}
      <ServicesBento />

      {/* Interactive Playbook Blueprint Segment */}
      <Playbook />

      {/* Brand Creative & Telemetry Production Showcase */}
      <CreativeShowcase />

      {/* Realized Case Portfolios Section */}
      <CaseStudies />

      {/* Interactive Campaign Yield Calculator & Simulator */}
      <CampaignSimulator />

      {/* Partner Testimonials Carousel Section */}
      <Testimonials />

      {/* Leadership Brain Trust Profiles */}
      <Team />

      {/* Expandable Project FAQs Accordion Section */}
      <Faq />

      {/* Master Location Coordinates & Consultation Ingress Form */}
      <ContactHub />

      {/* Elite Layered Footer Section */}
      <Footer />

      {/* Universal Floating Consultation Scheduler Modal Overlay */}
      <AnimatePresence>
        {isConsultationOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Ambient Background Dark Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetAllFormStates}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
              id="consultation-modal-backdrop"
            />

            {/* Modal Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative bg-[#0c0c11] border border-white/10 w-full max-w-lg rounded-3xl p-6 md:p-8 overflow-y-auto max-h-[90vh] shadow-[0_30px_70px_rgba(0,0,0,0.8)] z-10 text-left"
              id="consultation-dialog-panel"
            >
              
              {/* Floating window close button */}
              <button
                onClick={resetAllFormStates}
                className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                id="close-consultation-modal"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {modalSubmitSuccess ? (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/30 flex items-center justify-center mb-2">
                      <CheckCircle2 className="w-10 h-10 animate-bounce" />
                    </div>
                    <span className="text-xs font-mono text-brand-emerald uppercase tracking-widest font-bold">
                      Calendar Syncing Vetted
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-white">
                      Brand Audit Slotted!
                    </h3>
                    <p className="font-sans text-xs text-gray-300 leading-relaxed max-w-sm">
                      We've reserved your session. An automated calendar invite detailing our shared meet coordination link has been queued for dispatch.
                    </p>
                    <button
                      onClick={resetAllFormStates}
                      className="mt-6 px-8 py-3 rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 hover:scale-105 active:scale-95 transition-all shadow-[0_4px_20px_rgba(16,185,129,0.3)] cursor-pointer"
                    >
                      DISMISS SECURED WRITER
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4 text-left" id="modal-appointment-form">
                    
                    {/* Upper decorative indication line */}
                    <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                      <Sparkles className="w-4 h-4 text-brand-cyan" />
                      <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">
                        Book Free Campaign Strategy & Consultation
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-xl md:text-2xl text-white">
                      Coordinate Your Audit Strategy
                    </h3>
                    <p className="font-sans text-xs text-gray-400 leading-relaxed max-w-md">
                      Secure a direct 1-on-1 strategic session with Rohan Das or Sunita Deshmukh. We'll audit your current organic, and programmatic ad funnels.
                    </p>

                    {/* Form Input fields */}
                    <div className="flex flex-col gap-4 pt-2">
                      
                      {/* Name specification */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-input-name" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Company Brand Name *</label>
                        <input
                          id="modal-input-name"
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Acme Scaling Co"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-brand-emerald/60 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans"
                        />
                      </div>

                      {/* Brand Link URL specification */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-input-url" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Current Corporate Website URL</label>
                        <input
                          id="modal-input-url"
                          type="url"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          placeholder="e.g. https://yoursite.com"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-brand-emerald/60 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {/* Selected calendar target Date */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="modal-input-date" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-brand-emerald" /> Target Date *
                          </label>
                          <input
                            id="modal-input-date"
                            type="date"
                            required
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans cursor-pointer fill-white"
                          />
                        </div>

                        {/* Hour slot selection options */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="modal-input-slot" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-brand-cyan" /> Preferred Slot *
                          </label>
                          <select
                            id="modal-input-slot"
                            value={selectedTimeSlot}
                            onChange={(e) => setSelectedTimeSlot(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans cursor-pointer"
                          >
                            {timeslots.map((t) => (
                              <option key={t} value={t} className="bg-neutral-900 text-xs">{t}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Extra context textarea */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-input-notes" className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">Primary Objective & Key Metrics</label>
                        <textarea
                          id="modal-input-notes"
                          value={extraNotes}
                          onChange={(e) => setExtraNotes(e.target.value)}
                          placeholder="Specify key products, current average monthly sales spend, or conversion rates..."
                          rows={2}
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-emerald/30 transition-all font-sans resize-none"
                        />
                      </div>

                    </div>

                    {/* Modal Booking submit button with Loader spinners */}
                    <button
                      type="submit"
                      disabled={isModalSubmitting}
                      className="w-full py-4 rounded-xl text-xs font-display font-extrabold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 transition-all active:scale-95 shadow-[0_4px_30px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_40px_rgba(6,182,212,0.55)] cursor-pointer mt-4"
                      id="modal-book-submit-btn"
                    >
                      {isModalSubmitting ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                          <span>SYNCHRONIZING CALENDAR NODES...</span>
                        </div>
                      ) : (
                        <span>CONFIRM BRAND AUDIT STRATEGY</span>
                      )}
                    </button>

                    <div className="flex items-center gap-2 justify-center pt-2 text-[#444] border-t border-white/5 mt-2 text-[10px] font-mono">
                      <Shield className="w-3.5 h-3.5 text-[#444]" />
                      <span>SECURED COMPLIANCE WITH MRC DIRECTIVES</span>
                    </div>

                  </form>
                )}
              </AnimatePresence>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

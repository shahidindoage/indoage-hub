import React from "react";
import { Mail, Phone, MapPin, Sparkles, Send, Linkedin, Twitter, Facebook, Instagram, ShieldCheck, HelpCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#020203] border-t border-white/5 pt-12 pb-6 overflow-hidden" id="main-site-footer">
      {/* Visual neon light elements */}
      <div className="absolute bottom-[-100px] left-[50%] -translate-x-1/2 w-[70%] h-[150px] bg-brand-emerald/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full" id="footer-sections-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5 text-left">
          
          {/* Brand block (Cols 1-4) */}
          <div className="md:col-span-4 flex flex-col gap-6" id="footer-logo-brand">
            <a href="#" className="flex items-center gap-3 group" id="footer-logo-btn">
              <div className="relative w-40 overflow-hidden transition-all duration-300">
                <img
                  src="https://vrfacwizigigcpowkrye.supabase.co/storage/v1/object/public/General/indohub-logo-removebg-preview%20(1).png"
                  alt="IndoAge Hub Logo"
                  className="w-full h-full object-contain group-hover:scale-110 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </a>
            <p className="font-sans text-xs text-gray-400 leading-relaxed max-w-sm">
              We align award-grade visual creative assets with deep performance telemetry. IndoAge Hub serves risk-free cost-per-action acquisitions to skyrocket media indices that drive real growth metrics.
            </p>
            {/* Social Grid */}
            <div className="flex items-center gap-3 mt-2" id="footer-social-icons">
              {[
                { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com/company/indoage-hub" },
                { icon: <Twitter className="w-4 h-4" />, href: "https://twitter.com/indoage" },
                { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com/indoage" },
                { icon: <Facebook className="w-4 h-4" />, href: "https://facebook.com/indoage" },
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 transition-all"
                  aria-label={`IndoAge Hub Social ${idx}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Services Fast-links (Cols 5-7) */}
          <div className="md:col-span-3 flex flex-col gap-5" id="footer-services-links">
            <h4 className="text-xs uppercase font-mono tracking-widest text-white font-bold">
              Capabilities Suite
            </h4>
            <div className="flex flex-col gap-3 font-sans text-xs text-gray-400">
              <a href="#services" className="hover:text-brand-emerald transition-colors">Social Media Blitz</a>
              <a href="#services" className="hover:text-brand-emerald transition-colors">Performance Affiliate Networks</a>
              <a href="#services" className="hover:text-brand-emerald transition-colors">Precision SEO Content Loops</a>
              <a href="#services" className="hover:text-brand-emerald transition-colors">Programmatic Ad Channels</a>
              <a href="#services" className="hover:text-brand-emerald transition-colors">High-Yield Lead Generation</a>
              <a href="#services" className="hover:text-brand-emerald transition-colors">Email Lifecycle Automations</a>
            </div>
          </div>

          {/* Corporate Core Links (Cols 8-9) */}
          <div className="md:col-span-2 flex flex-col gap-5" id="footer-corporate-links">
            <h4 className="text-xs uppercase font-mono tracking-widest text-white font-bold">
              IndoAge Hub
            </h4>
            <div className="flex flex-col gap-3 font-sans text-xs text-gray-400">
              <a href="#hero" className="hover:text-brand-cyan transition-colors">Home Landing</a>
              <a href="#metrics" className="hover:text-brand-cyan transition-colors">Vetted Metrics</a>
              <a href="#case-studies" className="hover:text-brand-cyan transition-colors">Case Portfolios</a>
              <a href="#team" className="hover:text-brand-cyan transition-colors">Creative Team</a>
              <a href="#faq" className="hover:text-brand-cyan transition-colors">Dispatch FAQ</a>
              <a href="#contact" className="hover:text-brand-cyan transition-colors">Offices Hub</a>
            </div>
          </div>

          {/* Secure Updates Subscribe (Cols 10-12) */}
          <div className="md:col-span-3 flex flex-col gap-5" id="footer-newsletter-box">
            <h4 className="text-xs uppercase font-mono tracking-widest text-white font-bold">
              Insights dispatch
            </h4>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Subscribe to secure our periodic optimization audits and semantic search trend analyses.
            </p>
            {/* Quick newsletter inline input */}
            <div className="flex p-1.5 rounded-xl bg-white/5 border border-white/5 mt-2" id="footer-newsletter-form">
              <input
                type="email"
                placeholder="Secure Email..."
                aria-label="Secure Email input for Newsletter"
                className="w-full text-xs font-sans bg-transparent px-3 text-white focus:outline-none focus:ring-0 placeholder:text-gray-500"
              />
              <button
                className="p-2 bg-brand-emerald rounded-lg hover:bg-emerald-400 text-black transition-all font-display font-medium cursor-pointer"
                aria-label="Subscribe submit button"
              >
                <Send className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          </div>

        </div>

        {/* Lower row footer info copyright disclosures */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-center gap-6" id="footer-bottom-copyright">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left justify-center">
            <span className="font-sans text-[11px] text-[#555] text-center">
              &copy; {currentYear} IndoAge Hub Private Limited. All corporate rights secured.
            </span>
            {/* <div className="hidden sm:flex w-1.5 h-1.5 bg-[#444] rounded-full" /> */}
            {/* <a href="#faq" className="font-sans text-[11px] text-[#555] hover:text-white transition-all">Privacy Directives</a> */}
            {/* <div className="hidden sm:flex w-1.5 h-1.5 bg-[#444] rounded-full" /> */}
            {/* <a href="#faq" className="font-sans text-[11px] text-[#555] hover:text-white transition-all">Publishing Terms</a> */}
          </div>

          {/* Vetted logo markers inline */}
          {/* <div className="flex items-center gap-2 text-[#555]" id="footer-regulatory-badges">
            <ShieldCheck className="w-4 h-4 text-[#555]" />
            <span className="font-mono text-[9px] uppercase tracking-widest">
              MRC brand compliance certified node
            </span>
          </div> */}
        </div>

      </div>
    </footer>
  );
}

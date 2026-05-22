import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sparkles, PhoneCall, ChevronDown } from "lucide-react";

interface HeaderProps {
  onOpenConsultation: () => void;
}

interface NavLink {
  name: string;
  href: string;
  dropdownItems?: { name: string; href: string }[];
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Safety check: closes desktop dropdown if a user clicks completely outside of it
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDesktopDropdownOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinks: NavLink[] = [
    { name: "Home", href: "#" },
    { name: "Advertisers", href: "#" },
    { name: "Publishers", href: "#" },
    {
      name: "Services",
      href: "#",
      dropdownItems: [
        { name: "Affiliate Marketing", href: "#affiliate-marketing" },
        { name: "SEO Service", href: "#seo-service" },
        { name: "Paid Marketing", href: "#paid-marketing" },
        { name: "Website Designing", href: "#website-designing" },
        { name: "Social Media Marketing", href: "#social-media-marketing" },
        { name: "Graphic Designing", href: "#graphic-designing" },
      ],
    },
    { name: "About", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <header
      id="main-nav-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050507]/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group" id="nav-brand-logo">
          <div className="relative w-40 overflow-hidden transition-all duration-300">
            <img
              src="https://vrfacwizigigcpowkrye.supabase.co/storage/v1/object/public/General/indohub-logo-removebg-preview%20(1).png"
              alt="IndoAge Hub Logo"
              className="w-full h-full object-contain "
              referrerPolicy="no-referrer"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" id="desktop-nav-menu">
          {navLinks.map((link) => {
            if (link.dropdownItems) {
              return (
                <div 
                  key={link.name} 
                  ref={dropdownRef}
                  className="relative py-2" // Added vertical padding to the bridge container
                  onMouseEnter={() => setIsDesktopDropdownOpen(true)}
                  onMouseLeave={() => setIsDesktopDropdownOpen(false)}
                >
                  <button
                    onClick={() => setIsDesktopDropdownOpen(!isDesktopDropdownOpen)}
                    className="flex items-center gap-1 font-sans text-sm text-gray-300 hover:text-white transition-all duration-200"
                    aria-expanded={isDesktopDropdownOpen}
                  >
                    <span>{link.name}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDesktopDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* Dropdown Menu Container */}
                  {isDesktopDropdownOpen && (
                    <div className="absolute top-full left-0 pt-2 w-60 z-50">
                      {/* Inner Styled Box */}
                      <div className="bg-[#0a0a0d] border border-white/10 rounded-xl p-2 shadow-2xl backdrop-blur-xl">
                        {link.dropdownItems.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsDesktopDropdownOpen(false)}
                            className="block px-4 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-150"
                          >
                            {item.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm text-gray-300 hover:text-white transition-all duration-200 hover:-translate-y-[1px]"
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4" id="desktop-nav-ctas">
          <button
            onClick={onOpenConsultation}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-display font-medium text-white overflow-hidden bg-gradient-to-r from-emerald-600 to-cyan-600 transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.4)]"
            id="nav-cta-btn"
          >
            <Sparkles className="w-3.5 h-3.5 text-glow-emerald" />
            <span>Affiliate Login</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-white p-2"
          aria-label="Toggle menu"
          id="mobile-menu-trigger"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed top-[72px] left-0 w-full max-h-[calc(100vh-72px)] overflow-y-auto bg-[#0a0a0d]/98 border-b border-white/5 backdrop-blur-lg flex flex-col px-6 py-8 gap-6 z-40"
          id="mobile-nav-panel"
        >
          {navLinks.map((link) => {
            if (link.dropdownItems) {
              return (
                <div key={link.name} className="flex flex-col border-b border-white/5 pb-2">
                  <button
                    onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                    className="flex justify-between items-center text-lg font-display text-gray-300 hover:text-white transition-all w-full text-left"
                  >
                    <span>{link.name}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isMobileDropdownOpen ? "rotate-180" : ""}`} />
                  </button>
                  
                  {/* Mobile Dropdown Submenu */}
                  {isMobileDropdownOpen && (
                    <div className="flex flex-col gap-3 mt-3 pl-4 transition-all">
                      {link.dropdownItems.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setIsMobileDropdownOpen(false);
幕                        }}
                          className="text-base font-sans text-gray-400 hover:text-white transition-all"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-display text-gray-300 hover:text-white border-b border-white/5 pb-2 transition-all"
              >
                {link.name}
              </a>
            );
          })}
          
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenConsultation();
            }}
            className="w-full justify-center flex items-center gap-3 px-6 py-4 rounded-xl text-sm font-display font-semibold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 mt-2"
            id="mobile-nav-cta"
          >
            <PhoneCall className="w-4 h-4" />
            <span>BOOK A FREE AUDIT</span>
          </button>
        </div>
      )}
    </header>
  );
}
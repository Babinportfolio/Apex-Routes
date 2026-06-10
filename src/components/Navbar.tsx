/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Compass, Menu, X, Phone, Wrench, UploadCloud, Trash2, HelpCircle, Check, Info } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (packageName?: string) => void;
  customLogo: string | null;
  customBrandName1: string;
  customBrandName2: string;
  customSub: string;
  onUpdateBranding: (logo: string | null, name1: string, name2: string, sub: string) => void;
}

export default function Navbar({ 
  onOpenBooking, 
  customLogo, 
  customBrandName1, 
  customBrandName2, 
  customSub, 
  onUpdateBranding 
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);

  // Studio form states
  const [tempLogo, setTempLogo] = useState<string | null>(customLogo);
  const [tempName1, setTempName1] = useState(customBrandName1);
  const [tempName2, setTempName2] = useState(customBrandName2);
  const [tempSub, setTempSub] = useState(customSub);
  const [copySuccess, setCopySuccess] = useState(false);

  // Sync state if parent branding changes
  useEffect(() => {
    setTempLogo(customLogo);
    setTempName1(customBrandName1);
    setTempName2(customBrandName2);
    setTempSub(customSub);
  }, [customLogo, customBrandName1, customBrandName2, customSub]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Routes Map', href: '#routes' },
    { name: 'Travel Packages', href: '#packages' },
    { name: 'Our Fleet', href: '#family-fleet' },
    { name: 'Price Customizer', href: '#price-customizer' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of navbar approx
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setTempLogo(base64);
        onUpdateBranding(base64, tempName1, tempName2, tempSub);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyBranding = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateBranding(tempLogo, tempName1, tempName2, tempSub);
    setIsStudioOpen(false);
  };

  const handleResetBranding = () => {
    setTempLogo(null);
    setTempName1('APEX');
    setTempName2('ROUTES');
    setTempSub('South India Premium');
    onUpdateBranding(null, 'APEX', 'ROUTES', 'South India Premium');
  };

  const copyManualInstructions = () => {
    const txt = `To serve your own logo permanently in code:
1. Save your logo image as "/public/logo.png" or "/public/logo.jpg".
2. In App.tsx, update:
   onUpdateBranding("/logo.png", "YOUR_NAME", "YOUR_SUBTITLE");`;
    navigator.clipboard.writeText(txt);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary-dark/85 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              onClick={(e) => handleLinkClick(e, '#')}
              className="flex items-center group cursor-pointer"
            >
              {customLogo ? (
                <div className="h-24 md:h-32 lg:h-36 flex items-center justify-center overflow-hidden">
                  <img 
                    src={customLogo} 
                    alt="Logo" 
                    className="h-full w-auto object-contain max-h-full" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="bg-gradient-to-tr from-accent-orange to-accent-gold p-3 rounded-xl shadow-md group-hover:rotate-12 transition-transform duration-300">
                  <Compass className="w-8 h-8 text-white" />
                </div>
              )}
            </a>

            {/* Premium, discreet gear customization control badge */}
            <button
              onClick={() => setIsStudioOpen(true)}
              className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] text-accent-gold font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
              title="Branding Studio: Upload logo & change names"
            >
              <Wrench className="w-3 h-3 text-accent-orange" />
              <span>Branding Panel</span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm font-medium text-gray-300 hover:text-accent-gold transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-accent-orange hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Quick CTAs */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+918838539774"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-200 hover:text-white border border-white/10 hover:bg-white/5 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-accent-gold" />
                <span>+91 88385 39774</span>
              </a>
              <button
                onClick={() => onOpenBooking()}
                className="bg-accent-orange hover:bg-accent-orange-hover text-white px-5 py-2 rounded-xl text-sm font-bold shadow-lg shadow-accent-orange/20 hover:shadow-accent-orange/30 transform hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Book Travel
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary-dark/95 backdrop-blur-xl border-b border-white/10 py-6 px-4 animate-fade-in shadow-2xl">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-base font-semibold text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-all"
              >
                {link.name}
              </a>
            ))}
            <hr className="border-white/10 my-1" />
            <div className="flex flex-col gap-3 px-3">
              <a
                href="tel:+918838539774"
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-sm font-bold text-gray-200 hover:bg-white/5"
              >
                <Phone className="w-4 h-4 text-accent-gold" />
                <span>Call +91 88385 39774</span>
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-accent-orange hover:bg-accent-orange-hover text-white py-3 rounded-xl text-sm font-bold shadow-lg"
              >
                Book Travel Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BRANDING CLIENT & DEV STUDIO OVERLAY MODAL */}
      {isStudioOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-[#02001e]/80 backdrop-blur-md" 
            onClick={() => setIsStudioOpen(false)} 
          />
          
          <div className="bg-primary-dark/95 border border-white/15 rounded-2xl w-full max-w-xl p-6 relative z-10 shadow-2xl animate-scaleUp text-left max-h-[90vh] overflow-y-auto scrollbar-thin">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-accent-orange" />
                <h3 className="font-display font-black text-lg text-white">White-Label Branding Studio</h3>
              </div>
              <button 
                onClick={() => setIsStudioOpen(false)}
                className="p-1 text-gray-400 hover:text-white transition-colors hover:bg-white/5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preview Banner */}
            <div className="mb-6 p-4 rounded-xl border border-white/5 bg-gradient-to-r from-white/[0.01] to-white/[0.04]">
              <span className="text-[10px] uppercase tracking-widest text-accent-gold font-bold block mb-2">Real-Time Design Preview</span>
              <div className="flex items-center gap-3 bg-[#03001e] px-4 py-3 rounded-lg border border-white/5">
                {tempLogo ? (
                  <div className="bg-white/10 p-1 rounded-lg border border-white/20 w-10 h-10 flex items-center justify-center overflow-hidden shrink-0">
                    <img src={tempLogo} alt="Logo preview" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                ) : (
                  <div className="bg-gradient-to-tr from-accent-orange to-accent-gold p-2 rounded-lg shrink-0">
                    <Compass className="w-5 h-5 text-white" />
                  </div>
                )}
                <div>
                  <span className="font-display font-black text-base text-white tracking-wide">
                    {tempName1 || 'APEX'}<span className="text-accent-orange ml-0.5">{tempName2 || 'ROUTES'}</span>
                  </span>
                  <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 -mt-0.5 font-medium">{tempSub || 'South India Premium'}</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleApplyBranding} className="space-y-4">
              
              {/* File Upload section */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-widest mb-1.5">Company Logo Upload</label>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <input
                      type="file"
                      id="studio-logo-upload"
                      accept="image/*"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="studio-logo-upload"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition-all cursor-pointer border-dashed hover:border-accent-gold/50"
                    >
                      <UploadCloud className="w-4 h-4 text-accent-orange" />
                      <span>Choose Logo File or Drag & Drop</span>
                    </label>
                  </div>
                  {tempLogo && (
                    <button
                      type="button"
                      onClick={() => setTempLogo(null)}
                      className="p-2.5 rounded-xl border border-red-500/20 bg-red-950/20 hover:bg-red-950/30 text-red-400 hover:text-red-300 transition-all cursor-pointer flex items-center justify-center shrink-0"
                      title="Delete custom logo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Company name inputs */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-widest mb-1.5">Agency Title Line 1</label>
                  <input
                    type="text"
                    value={tempName1}
                    onChange={(e) => setTempName1(e.target.value)}
                    placeholder="APEX"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-accent-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-widest mb-1.5">Agency Title Line 2</label>
                  <input
                    type="text"
                    value={tempName2}
                    onChange={(e) => setTempName2(e.target.value)}
                    placeholder="ROUTES"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-accent-gold"
                  />
                </div>
              </div>

              {/* Subheading text input */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-widest mb-1.5">Subheading / Badge text</label>
                <input
                  type="text"
                  value={tempSub}
                  onChange={(e) => setTempSub(e.target.value)}
                  placeholder="South India Premium"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-accent-gold"
                />
              </div>

              {/* Step-by-Step Native Developer Guide code-box */}
              <div className="border-t border-white/10 pt-4 mt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase text-accent-gold tracking-widest flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>How to Add Your Logo Manually</span>
                  </span>
                  <button
                    type="button"
                    onClick={copyManualInstructions}
                    className="text-[10px] text-gray-400 hover:text-white transition-colors"
                  >
                    {copySuccess ? 'Copied!' : 'Copy Info'}
                  </button>
                </div>
                
                <div className="p-3 bg-black/50 border border-white/5 rounded-lg space-y-2 text-[10.5px] text-gray-400 leading-normal">
                  <p className="flex gap-1.5">
                    <span className="text-accent-orange font-bold font-mono">1.</span>
                    <span>Put your logo file inside the <code className="bg-white/5 text-gray-300 px-1 py-0.5 rounded font-mono">public</code> sub-directory (e.g. name it <code className="bg-white/5 text-white px-1 font-mono">logo.png</code>).</span>
                  </p>
                  <p className="flex gap-1.5">
                    <span className="text-accent-orange font-bold font-mono">2.</span>
                    <span>It will then be instantly available during build as <code className="bg-white/5 text-accent-gold px-1 py-0.5 rounded font-mono">"/logo.png"</code>.</span>
                  </p>
                  <p className="flex gap-1.5">
                    <span className="text-accent-orange font-bold font-mono">3.</span>
                    <span>Paste this URL into the <code className="bg-white/5 text-gray-300 px-1 py-0.5 rounded font-mono">Company Logo</code> input above, or update the initial React state values permanently to lock them in.</span>
                  </p>
                </div>
              </div>

              {/* Form buttons */}
              <div className="flex gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={handleResetBranding}
                  className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Reset Defaults
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-tr from-accent-orange to-accent-gold text-white text-xs font-black py-2.5 rounded-xl shadow-lg transition-all text-center hover:opacity-90 cursor-pointer"
                >
                  Apply & Save Branding
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </nav>
  );
}

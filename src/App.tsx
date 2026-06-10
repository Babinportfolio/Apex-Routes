/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  ChevronDown, 
  Map, 
  ArrowRight,
  Headphones,
  Instagram,
  Compass,
  MessageSquare
} from 'lucide-react';

import Navbar from './components/Navbar';
import BookingModal from './components/BookingModal';
import InteractiveRouteMap from './components/InteractiveRouteMap';
import PackageSection from './components/PackageSection';
import FloatingWidgets from './components/FloatingWidgets';
import PricingCustomizer from './components/PricingCustomizer';
import BrandedFleet from './components/BrandedFleet';

import { DE_PACKAGES } from './data';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1506461883276-594a12b11cc3?auto=format&fit=crop&w=1920&q=80', // Munnar Hills Tea Fields
  'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=80', // Alleppey Houseboats Glowing Dawn
  'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1920&q=80'  // Mysore Palace illuminated night
];

export default function App() {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [targetPackage, setTargetPackage] = useState<string | undefined>(undefined);
  
  // Custom branding states
  const [customLogo, setCustomLogo] = useState<string | null>('/logo.png');
  const [customBrandName1, setCustomBrandName1] = useState<string>('APEX');
  const [customBrandName2, setCustomBrandName2] = useState<string>('ROUTES');
  const [customSub, setCustomSub] = useState<string>('South India Premium');

  // Load corporate brand details on mount
  useEffect(() => {
    try {
      const storedLogo = localStorage.getItem('apex_routes_custom_logo');
      const storedName1 = localStorage.getItem('apex_routes_custom_name1');
      const storedName2 = localStorage.getItem('apex_routes_custom_name2');
      const storedSub = localStorage.getItem('apex_routes_custom_sub');

      if (storedLogo) {
        setCustomLogo(storedLogo);
      } else {
        setCustomLogo('/logo.png');
      }
      if (storedName1) setCustomBrandName1(storedName1);
      if (storedName2) setCustomBrandName2(storedName2);
      if (storedSub) setCustomSub(storedSub);
    } catch (e) {
      console.error('Error loading branding:', e);
    }
  }, []);

  const handleUpdateBranding = (logo: string | null, name1: string, name2: string, sub: string) => {
    setCustomLogo(logo);
    setCustomBrandName1(name1);
    setCustomBrandName2(name2);
    setCustomSub(sub);

    try {
      if (logo) {
        localStorage.setItem('apex_routes_custom_logo', logo);
      } else {
        localStorage.removeItem('apex_routes_custom_logo');
      }
      localStorage.setItem('apex_routes_custom_name1', name1);
      localStorage.setItem('apex_routes_custom_name2', name2);
      localStorage.setItem('apex_routes_custom_sub', sub);
    } catch (e) {
      console.error('Error saving branding:', e);
    }
  };
  
  // Customizer booking state parameters
  const [customTier, setCustomTier] = useState<'Standard' | 'Luxury' | 'Elite'>('Luxury');
  const [customPassengers, setCustomPassengers] = useState(4);
  const [customNotes, setCustomNotes] = useState('');
  const [overridePrice, setOverridePrice] = useState<number | undefined>(undefined);
  
  // Fleet linked customizer selection
  const [selectedCarFromFleet, setSelectedCarFromFleet] = useState<string | undefined>(undefined);
  
  // State to filter package when clicking on a destination card
  const [filterDestName, setFilterDestName] = useState<string | null>(null);

  // Automatic hero slides transition timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(slideTimer);
  }, []);

  const handleOpenBookingWithPackage = (packageName?: string) => {
    setCustomTier('Luxury');
    setCustomPassengers(1);
    setCustomNotes('');
    setOverridePrice(undefined);
    setTargetPackage(packageName);
    setIsBookingOpen(true);
  };

  const handleOpenCustomizerBooking = (
    pName: string, 
    selectedCar: string, 
    tier: string, 
    passengersCount: number, 
    notes: string
  ) => {
    const basePkg = DE_PACKAGES.find(p => p.title === pName) || DE_PACKAGES[1];
    const basePricePerPerson = basePkg.price;
    const stayMult = tier === 'Standard' ? 0.85 : tier === 'Luxury' ? 1.0 : 1.35;
    
    const currentVehicleObj = [
      { name: 'Suzuki Ciaz', extraPerDay: 1100 },
      { name: 'Toyota Etios', extraPerDay: 1000 },
      { name: 'Swift Dzire', extraPerDay: 900 },
      { name: 'Toyota Glanza', extraPerDay: 1200 },
      { name: 'Toyota Innova', extraPerDay: 2200 },
      { name: 'Innova Crysta', extraPerDay: 2600 },
      { name: 'Suzuki Ertiga', extraPerDay: 1800 },
      { name: 'Toyota Rumion', extraPerDay: 2000 },
      { name: 'Tempo Traveller', extraPerDay: 4500 },
      { name: 'Tata Marcopolo', extraPerDay: 5800 },
      { name: 'Benz Tourister', extraPerDay: 8500 },
    ].find(v => v.name === selectedCar) || { extraPerDay: 2600 };
    
    const adultsMatch = notes.match(/Adults:\s*(\d+)/);
    const kidsMatch = notes.match(/Children\s*\(5-12\s*yr\):\s*(\d+)/);
    
    const adultsNum = adultsMatch ? parseInt(adultsMatch[1]) : 4;
    const kidsNum = kidsMatch ? parseInt(kidsMatch[1]) : 1;
    const billablePassengers = adultsNum + (kidsNum * 0.5);
    
    const baseAccommodationsTourCost = basePricePerPerson * billablePassengers * stayMult;
    const vehiclesTourCost = currentVehicleObj.extraPerDay * basePkg.days;
    
    let addonsCost = 0;
    const totalPeople = adultsNum + kidsNum;
    if (notes.includes('VIP Temple')) addonsCost += 750 * totalPeople;
    if (notes.includes('South Thali')) addonsCost += 900 * totalPeople;
    if (notes.includes('Photo Shoot')) addonsCost += 2800;

    const finalSumObjPrice = Math.round(baseAccommodationsTourCost + vehiclesTourCost + addonsCost);

    setCustomTier(tier as any);
    setCustomPassengers(passengersCount);
    setCustomNotes(notes);
    setOverridePrice(finalSumObjPrice);
    setTargetPackage(pName);
    setIsBookingOpen(true);
  };

  const handleSelectVehicleForCustomizer = (vehicleName: string) => {
    setSelectedCarFromFleet(vehicleName);
    const calc = document.getElementById('price-customizer');
    if (calc) {
      calc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDestination = (destName: string) => {
    // We target packages with that destinaton name, scroll down, and filter
    setFilterDestName(destName);
    
    // Smooth scroll down to package block
    const pkgSection = document.getElementById('packages');
    if (pkgSection) {
      const offset = 80;
      const elementPosition = pkgSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleAnchorScroll = (href: string) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#03001e] min-h-screen text-gray-200 antialiased overflow-x-hidden selection:bg-accent-orange selection:text-white relative">
      
      {/* Global Animated Cosmic Backdrop */}
      <div className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Soft floating background light blobs that drift slowly across screens */}
        <div className="absolute top-[5%] left-[-15%] w-[600px] h-[600px] rounded-full bg-accent-orange/5 blur-[160px] animate-drift-slow" />
        <div className="absolute top-[40%] right-[-10%] w-[700px] h-[700px] rounded-full bg-accent-gold/5 blur-[180px] animate-drift-slow-reverse" />
        <div className="absolute bottom-[10%] left-[10%] w-[600px] h-[600px] rounded-full bg-[#12104c]/40 blur-[150px] animate-drift-slow" style={{ animationDuration: '28s' }} />
        
        {/* Twinkling ambient micro starlights */}
        <div className="absolute top-[12%] right-[20%] w-1.5 h-1.5 rounded-full bg-white/30 animate-ping" style={{ animationDuration: '5s' }} />
        <div className="absolute top-[28%] left-[8%] w-1 h-1 rounded-full bg-white/20 animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[62%] right-[10%] w-1.5 h-1.5 rounded-full bg-accent-gold/40 animate-ping" style={{ animationDuration: '7s' }} />
        <div className="absolute bottom-[20%] left-[30%] w-1 h-1 rounded-full bg-accent-orange/40 animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-[45%] right-[35%] w-1 h-1 rounded-full bg-white/30 animate-pulse" style={{ animationDuration: '6s' }} />
      </div>
      
      {/* Floating fast widgets (WhatsApp, Call, Instagram page links) */}
      <FloatingWidgets />

      {/* Primary Sticky Header */}
      <Navbar 
        onOpenBooking={() => handleOpenBookingWithPackage()} 
        customLogo={customLogo}
        customBrandName1={customBrandName1}
        customBrandName2={customBrandName2}
        customSub={customSub}
        onUpdateBranding={handleUpdateBranding}
      />

      {/* CINEMATIC HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Automatic slideshow images */}
        {HERO_IMAGES.map((imgSrc, index) => (
          <div
            key={imgSrc}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              index === activeHeroIdx ? 'opacity-40 scale-105' : 'opacity-0 scale-100'
            }`}
            style={{ transitionProperty: 'opacity, transform' }}
          >
            <img
              referrerPolicy="no-referrer"
              src={imgSrc}
              alt="South India premium visual landscape representation"
              className="w-full h-full object-cover select-none pointer-events-none"
            />
          </div>
        ))}

        {/* Premium ambient overlays: Dark glass vignetting and noise */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#03001e] via-[#03001e]/60 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#03001e] to-transparent z-15" />

        {/* Animated dynamic floating cosmic particles (Minimal Animation Background) */}
        <div className="absolute inset-0 z-10 pointer-events-none select-none overflow-hidden">
          {/* Drifting glowing amber orb 1 */}
          <div className="absolute top-[15%] left-[5%] w-96 h-96 rounded-full bg-accent-orange/10 blur-[130px] animate-drift-slow" />
          {/* Drifting glowing gold orb 2 */}
          <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full bg-accent-gold/5 blur-[140px] animate-drift-slow-reverse" />
          {/* Micro starlights sparklers */}
          <div className="absolute top-[40%] right-[30%] w-1.5 h-1.5 rounded-full bg-white/40 animate-ping" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-[40%] left-[25%] w-1.5 h-1.5 rounded-full bg-accent-orange/30 animate-ping" style={{ animationDuration: '6s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-8 pt-20">
          
          {/* Majestic Hero Headline styling */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7.5xl text-white tracking-tight leading-[1.1]">
              India's First Price Customizable <br />
              <span className="text-gradient">Tours & Travels</span>
            </h1>
          </div>

          {/* Interactive CTAs line */}
          <div className="flex items-center justify-center pt-4 max-w-xs mx-auto">
            <a
              id="hero-book-now"
              href="https://wa.me/918838539774?text=Hello%20Apex%20Routes%21%20I%20want%20to%20instantly%20reserve%20a%20South%20India%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-accent-orange to-accent-gold text-white font-black text-base px-10 py-4 rounded-xl shadow-lg shadow-accent-orange/20 hover:shadow-accent-orange/40 transform hover:-translate-y-0.5 transition-all text-center cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 fill-white text-accent-gold shrink-0" />
              <span>Book Now</span>
            </a>
          </div>

          {/* Anchors slider indicator indicators pointing map planner segment */}
          <div className="pt-12 text-center animate-bounce">
            <button
              onClick={() => handleAnchorScroll('#routes')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer text-xs font-semibold flex flex-col items-center gap-2 mx-auto"
            >
              <span>Explore Routes Below</span>
              <ChevronDown className="w-4 h-4 text-accent-gold" />
            </button>
          </div>
        </div>
      </section>

      {/* CORE ROUTES INTERACTIVE MAP SEGMENT (Top Routes Section) */}
      <InteractiveRouteMap onSelectRoutePkg={handleSelectDestination} />

      {/* SIGNATURE ESCORTED PACKAGES BOARD LIST (Packages catalog) */}
      <PackageSection
        onSelectPackage={handleOpenBookingWithPackage}
        filterDestinationName={filterDestName}
        onClearDestFilter={() => setFilterDestName(null)}
      />

      {/* APEX BRANDED CARS FLEET SHOWCASE */}
      <BrandedFleet onSelectVehicleForCustomizer={handleSelectVehicleForCustomizer} />

      {/* APEX LIVE PRICE CUSTOMIZATION ENGINE */}
      <PricingCustomizer 
        onOpenBookingWithDetails={handleOpenCustomizerBooking} 
        selectedCarFromFleet={selectedCarFromFleet}
      />

      {/* FINAL DRAMATIC CTA BANNER */}
      <section id="final-cta" className="py-24 bg-gradient-to-r from-[#0d0933] via-[#040121] to-[#12104c] relative overflow-hidden text-center border-t border-b border-white/10">
        
        {/* Ambient visuals */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-accent-orange/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Ready For Your Next Journey?
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Reserve custom tour class allocations. Discuss high priority hotel integrations with our desk in Bangalore/Madurai instantly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto pt-4">
            
            <a
              href="https://wa.me/918838539774?text=Hello%20Apex%20Routes%21%20I%20want%20to%20instantly%20reserve%20a%20South%20India%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4 fill-white text-green-600" />
              <span>WhatsApp Quick Booking</span>
            </a>

            <a
              href="tel:+918838539774"
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-200 hover:text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Dial Hotline Now</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-200 hover:text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <Instagram className="w-4 h-4 text-accent-gold" />
              <span>Instagram Feed</span>
            </a>
          </div>
        </div>
      </section>

      {/* ULTRA PRESTIGE BRAND FOOTER */}
      <footer className="pt-20 pb-10 bg-[#02001a] border-t border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
            
            {/* Column 1 Logo details */}
            <div className="space-y-4 text-left">
              <div className="flex items-center">
                {customLogo ? (
                  <div className="h-24 md:h-32 lg:h-36 flex items-center justify-center overflow-hidden">
                    <img 
                      src={customLogo} 
                      alt="Footer Logo" 
                      className="h-full w-auto object-contain max-h-full" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="bg-gradient-to-tr from-accent-orange to-accent-gold p-3 rounded-xl shadow-sm">
                    <Compass className="w-8 h-8 text-white" />
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                Apex Routes is an elite licensed South India tour operator designing high comfort, culturally integrated hill expeditions and backwater voyages.
              </p>
              
              {/* Social row */}
              <div className="flex items-center gap-3 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:border-white/10 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2 Quick links */}
            <div className="space-y-4 text-left">
              <h4 className="text-xs font-bold font-display uppercase tracking-wider text-gray-200">Quick Navigation</h4>
              <ul className="space-y-2.5 text-xs">
                {['#routes', '#packages', '#family-fleet', '#price-customizer'].map((target) => (
                  <li key={target}>
                    <a
                      href={target}
                      onClick={(e) => { e.preventDefault(); handleAnchorScroll(target); }}
                      className="text-gray-400 hover:text-accent-gold transition-colors duration-150 capitalize"
                    >
                      {target.replace('#', '').replace('-', ' ')}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 Active Routes */}
            <div className="space-y-4 text-left">
              <h4 className="text-xs font-bold font-display uppercase tracking-wider text-gray-200">Active Southern routes</h4>
              <ul className="space-y-2.5 text-xs text-gray-400 font-sans">
                <li>• Bangalore → Mysore → Ooty</li>
                <li>• Chennai → Madurai → Rameswaram</li>
                <li>• Kochi → Munnar → Alleppey</li>
                <li>• Trivandrum → Kovalam → Varkala</li>
                <li className="text-accent-gold font-semibold">• Custom Western Ghat Trails</li>
              </ul>
            </div>

            {/* Column 4 Contact info */}
            <div className="space-y-4 text-left">
              <h4 className="text-xs font-bold font-display uppercase tracking-wider text-gray-200">Central Operations Desk</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-accent-gold select-none font-bold">HQ:</span>
                  <span>Azghiyamandapam, Marthandam</span>
                </li>
                <li>
                  <span className="text-accent-gold select-none font-bold">Tel:</span>{' '}
                  <a href="tel:+918838539774" className="hover:text-white transition-colors">+91 88385 39774</a> <span className="text-gray-600">/</span> <a href="tel:+919363939774" className="hover:text-white transition-colors">+91 93639 39774</a>
                </li>
                <li className="pt-2">
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] text-accent-gold bg-accent-gold/10 px-3 py-1.5 rounded-lg border border-accent-gold/20 font-bold hover:bg-accent-gold hover:text-primary-dark transition-all"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>Locate Office on Google Maps</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <hr className="border-white/10" />

          {/* Bottom Copyright and compliance */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
            <p>© 2026 Apex Routes™ - Luxury South India Travels. All royalties secured.</p>
            <div className="flex gap-4">
              <span className="hover:text-gray-400 cursor-pointer">Licence No: TRV-KA-992A</span>
              <span>•</span>
              <span className="hover:text-gray-400 cursor-pointer">Privacy Safeguards</span>
            </div>
          </div>
        </div>
      </footer>

      {/* CORE BOOKING INTERACTIVE FORM DRAWERS MODAL */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackageName={targetPackage}
        initialTier={customTier}
        initialPassengers={customPassengers}
        initialNotes={customNotes}
        overridePrice={overridePrice}
      />
    </div>
  );
}

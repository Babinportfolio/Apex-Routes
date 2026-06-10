/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Users, 
  Briefcase, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Award, 
  HelpCircle, 
  Sliders, 
  Heart, 
  ChevronRight,
  Car,
  CheckCircle,
  Home
} from 'lucide-react';
import { DE_PACKAGES } from '../data';

export const FAMILY_VEHICLES = [
  // Sedans
  { name: 'Suzuki Ciaz', label: 'Suzuki Ciaz Comfort Sedan', category: 'sedan', extraPerDay: 1100, capacity: '4+1 Pax' },
  { name: 'Toyota Etios', label: 'Toyota Etios Reliable Tourer', category: 'sedan', extraPerDay: 1000, capacity: '4+1 Pax' },
  { name: 'Swift Dzire', label: 'Maruti Suzuki Swift Dzire', category: 'sedan', extraPerDay: 900, capacity: '4+1 Pax' },
  { name: 'Toyota Glanza', label: 'Toyota Glanza Premium Hatch/Sedan', category: 'sedan', extraPerDay: 1200, capacity: '4+1 Pax' },
  
  // SUVs
  { name: 'Toyota Innova', label: 'Toyota Innova Classic Family SUV', category: 'suv', extraPerDay: 2200, capacity: '7 Pax' },
  { name: 'Innova Crysta', label: 'Premium Toyota Innova Crysta Suite', category: 'suv', extraPerDay: 2600, capacity: '7 Pax' },
  { name: 'Suzuki Ertiga', label: 'Maruti Suzuki Ertiga Compact SUV', category: 'suv', extraPerDay: 1800, capacity: '6+1 Pax' },
  { name: 'Toyota Rumion', label: 'Toyota Rumion Cruising MUV', category: 'suv', extraPerDay: 2000, capacity: '7 Pax' },
  
  // Coaches
  { name: 'Tempo Traveller', label: 'Force Tempo Traveller Premium Coach', category: 'coach', extraPerDay: 4500, capacity: '12-14 Pax' },
  { name: 'Tata Marcopolo', label: 'Tata Marcopolo Ultra Direct Cruiser Bus', category: 'coach', extraPerDay: 5800, capacity: '18-22 Pax' },
  { name: 'Benz Tourister', label: 'Mercedes-Benz VIP Prestige Tourister Coach', category: 'coach', extraPerDay: 8500, capacity: '10-12 Pax' },
];

interface PricingCustomizerProps {
  onOpenBookingWithDetails: (pName: string, selectedCar: string, tier: string, passengersCount: number, notes: string) => void;
  selectedCarFromFleet?: string;
}

export default function PricingCustomizer({ onOpenBookingWithDetails, selectedCarFromFleet }: PricingCustomizerProps) {
  // Packages selector
  const [selectedPkgId, setSelectedPkgId] = useState(DE_PACKAGES[1].id); // default Ooty family getaway
  
  // Customization vectors
  const adultsCount = 4; // default typical family of 4
  const childrenCount = 0;
  const stayTier = 'Luxury' as 'Standard' | 'Luxury' | 'Elite';
  const [selectedVehicle, setSelectedVehicle] = useState('Innova Crysta');
  const [vehicleCat, setVehicleCat] = useState<'sedan' | 'suv' | 'coach'>('suv');
  
  // Custom Family perks
  const childSafetySeat = true;
  const elderlyAssistance = false;
  const vipTempleDarshan = false;
  const traditionalFeastPass = false;
  const includeProfessionalPhotoSession = false;

  // Sync external car selected from another section
  useEffect(() => {
    if (selectedCarFromFleet) {
      setSelectedVehicle(selectedCarFromFleet);
      const found = FAMILY_VEHICLES.find(v => v.name === selectedCarFromFleet);
      if (found) {
        setVehicleCat(found.category as any);
      }
      // Smooth scroll to this customizer
      const calcSection = document.getElementById('price-customizer');
      if (calcSection) {
        calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [selectedCarFromFleet]);

  const packageObj = DE_PACKAGES.find(p => p.id === selectedPkgId) || DE_PACKAGES[1];

  const currentVehicleObj = FAMILY_VEHICLES.find(v => v.name === selectedVehicle) || FAMILY_VEHICLES[5];

  // Instantly compute the price breakdown. No mock delay, "no need to show the process", instant reactivity!
  const basePricePerPerson = packageObj.price;
  
  // Tier coefficients
  const tierMultiplier = stayTier === 'Standard' ? 0.85 : stayTier === 'Luxury' ? 1.0 : 1.35;
  
  // Base cost calculation
  // Families get kids (5-12 years) at highly discounted 50% flat rate, children below 5 are FREE!
  const billablePassengers = adultsCount + (childrenCount * 0.5);
  const tourDaysCount = packageObj.days;

  const baseAccommodationsTourCost = basePricePerPerson * billablePassengers * tierMultiplier;
  
  // Car cost based on days
  const vehiclesTourCost = currentVehicleObj.extraPerDay * tourDaysCount;

  // Addons cost
  let addonsCost = 0;
  const totalPeople = adultsCount + childrenCount;
  if (vipTempleDarshan) addonsCost += 750 * totalPeople;
  if (traditionalFeastPass) addonsCost += 900 * totalPeople;
  if (includeProfessionalPhotoSession) addonsCost += 2800;

  // Final computed sum
  const finalCalculatedPrice = Math.round(baseAccommodationsTourCost + vehiclesTourCost + addonsCost);

  const handleBookCustomTour = () => {
    const notesStr = `FAMILY CUSTOMIZED DETAILS:
• Adults: ${adultsCount}, Children (5-12 yr): ${childrenCount}.
• Family Vehicle: ${currentVehicleObj.label} (${currentVehicleObj.capacity}).
• Accommodation Standard: ${stayTier} Star Tier.
• Inclusive Perks: ${[
      childSafetySeat ? 'Child Car Safety Seats' : '',
      elderlyAssistance ? 'Elderly Chauffeur Assistance Care' : '',
      vipTempleDarshan ? 'Fasttrack VIP Temple Entry passes' : '',
      traditionalFeastPass ? 'South Thali Traditional Feast Pass' : '',
      includeProfessionalPhotoSession ? 'Professional Photo Shoot Session' : ''
    ].filter(Boolean).join(', ')}.`;

    onOpenBookingWithDetails(
      packageObj.title, 
      selectedVehicle, 
      stayTier, 
      totalPeople, 
      notesStr
    );
  };

  return (
    <section id="price-customizer" className="py-24 bg-[#05022a] border-t border-b border-white/10 relative overflow-hidden">
      
      {/* MINIMAL BACKGROUND ANIMATION: Slow-drifting glowing circles that stay strictly in background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Soft glowing ambient circle 1 */}
        <div className="absolute top-[10%] left-[15%] w-80 h-80 rounded-full bg-accent-orange/5 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        {/* Soft glowing ambient circle 2 */}
        <div className="absolute bottom-[10%] right-[15%] w-96 h-96 rounded-full bg-accent-gold/5 blur-[140px] animate-pulse" style={{ animationDuration: '12s' }} />
        {/* Slow drifting micro visual stars using CSS */}
        <div className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-accent-gold/40 animate-ping" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-accent-orange/40 animate-ping" style={{ animationDuration: '6s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Price-Customizable Tours
          </h2>
          <p className="text-gray-300 mt-3 text-sm sm:text-base leading-relaxed">
            No fixed rigid packages. You choose the family vehicle, customize passenger seats, adjust accommodation class, toggle kids benefits, and see prices modify active live.
          </p>
        </div>

        {/* Customizer Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* LEFT SIDE: Customizer Inputs (7 Columns) */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl backdrop-blur-md">
            
            <div className="flex items-center gap-3 pb-4 border-b border-white/5">
              <Sliders className="w-5 h-5 text-accent-orange" />
              <h3 className="font-display font-bold text-lg text-white">Select and Tailor Package Layout</h3>
            </div>

            {/* 1. Package Select */}
            <div className="space-y-3">
              <label className="block text-xs font-extrabold text-gray-300 uppercase tracking-widest">
                1. Select Core Base Itinerary
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DE_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      selectedPkgId === pkg.id
                        ? 'bg-accent-orange/15 border-accent-orange text-white shadow-md'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs font-bold font-display">
                      <span className="truncate pr-2">{pkg.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Choose Private Vehicle Class */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="block text-xs font-extrabold text-gray-300 uppercase tracking-widest">
                  2. Choose Private Vehicle Class
                </label>
                
                {/* Micro category selector tabs */}
                <div className="flex bg-white/5 border border-white/10 p-0.5 rounded-xl">
                  {(['sedan', 'suv', 'coach'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVehicleCat(cat)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        vehicleCat === cat
                          ? 'bg-gradient-to-tr from-accent-orange to-accent-gold text-white shadow-md'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {cat === 'coach' ? 'Coaches (10-22 Pax)' : cat === 'sedan' ? 'Sedans (4 Pax)' : 'SUVs (6-7 Pax)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FAMILY_VEHICLES.filter(v => v.category === vehicleCat).map((v) => (
                  <button
                    key={v.name}
                    onClick={() => setSelectedVehicle(v.name)}
                    className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                      selectedVehicle === v.name
                        ? 'bg-accent-gold/15 border-accent-gold text-white shadow-md shadow-accent-gold/5'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    <div className={`p-2 rounded-xl h-fit shrink-0 ${selectedVehicle === v.name ? 'bg-accent-gold text-black' : 'bg-white/10 text-white'}`}>
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold block">{v.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-white/10 text-gray-300 font-semibold">{v.capacity}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 block mt-0.5 leading-tight">{v.label}</span>
                      <span className="text-[11px] text-accent-gold font-bold block mt-1.5">₹{v.extraPerDay}/day tour charge</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Live Receipt Summary & Book CTA (5 Columns) */}
          <div className="lg:col-span-12 xl:col-span-5 lg:sticky lg:top-24 bg-gradient-to-br from-[#0c0542] to-[#160b64] border border-accent-orange/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            
            {/* Visual Tag */}
            <div className="absolute -top-3.5 left-6 bg-gradient-to-r from-accent-orange to-accent-gold text-white text-[10px] font-black tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg">
              Live Custom Quote
            </div>

            <div className="pt-2 text-left">
              <span className="text-xs font-bold text-gray-400 block uppercase tracking-widest">Selected Tour Package</span>
              <h4 className="font-display font-black text-2xl text-white mt-1">{packageObj.title}</h4>
              <p className="text-xs text-gray-300 mt-1.5 leading-relaxed">{packageObj.description}</p>
            </div>

            <hr className="border-white/10" />

            {/* Calculations Breakdown list */}
            <div className="space-y-3.5 text-xs text-justify">
              
              <div className="flex justify-between items-center text-gray-300">
                <span>Total Tour Duration:</span>
                <span className="font-bold text-white uppercase">{packageObj.days} Days / {packageObj.nights} Nights</span>
              </div>

              <div className="flex justify-between items-center text-gray-300">
                <span>Accommodation Class:</span>
                <span className="font-bold text-accent-gold uppercase">{stayTier} 4-Star Resort Class Included</span>
              </div>

              <div className="flex justify-between items-start text-gray-300">
                <div>
                  <span className="block">Private Assigned Vehicle:</span>
                  <span className="text-[10px] text-gray-400">({currentVehicleObj.label})</span>
                </div>
                <span className="font-mono text-white">₹{vehiclesTourCost.toLocaleString('en-IN')}</span>
              </div>

              {/* Freebies indicators list */}
              <div className="bg-white/5 border border-dashed border-white/15 rounded-xl p-3 space-y-1.5 mt-2">
                <p className="text-[10px] text-accent-gold font-bold uppercase tracking-widest flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>Free Premium Comforts Included:</span>
                </p>
                <div className="grid grid-cols-1 text-[10px] text-gray-300 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 shrink-0" />
                    <span>Pure mineral drinking water bottle crates in vehicle</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 shrink-0" />
                    <span>Kids Safety Auto Seat attached (Free)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 shrink-0" />
                    <span>Certified safe emergency chauffeur service (Free)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Total customizable cost box */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex justify-between items-center bg-gradient-to-r from-accent-orange/10 to-accent-gold/10">
              <div className="text-left">
                <span className="text-[10.5px] text-gray-400 uppercase tracking-widest font-bold block">Grand Family Price (All-Inclusive)</span>
                <span className="text-3xl font-black text-white font-display">₹{finalCalculatedPrice.toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-gray-400 block mt-0.5">No agency charges • Zero GST processing traps</span>
              </div>
              <div className="bg-accent-gold/20 p-2.5 rounded-xl border border-accent-gold/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7 text-accent-gold" />
              </div>
            </div>

            {/* CTA to book */}
            <button
              onClick={handleBookCustomTour}
              className="w-full bg-gradient-to-r from-accent-orange to-accent-gold hover:opacity-95 text-white font-black text-sm py-4 rounded-2xl shadow-xl shadow-accent-orange/15 hover:shadow-accent-orange/35 transition-all text-center flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 active:scale-98"
            >
              <span>Book My Customized Tour</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="block text-center text-[10.5px] text-gray-400">
              Your customized pricing and specs will be transferred directly to the booking pass.
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

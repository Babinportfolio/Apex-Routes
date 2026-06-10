/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, Phone, Mail, User, ShieldCheck, CheckCircle2, Navigation, Send } from 'lucide-react';
import { DE_PACKAGES } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageName?: string;
  initialTier?: 'Standard' | 'Luxury' | 'Elite';
  initialPassengers?: number;
  initialNotes?: string;
  overridePrice?: number;
}

export default function BookingModal({ 
  isOpen, 
  onClose, 
  selectedPackageName,
  initialTier,
  initialPassengers,
  initialNotes,
  overridePrice
}: BookingModalProps) {
  const [pack, setPack] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [tier, setTier] = useState('Standard');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceNum, setReferenceNum] = useState('');
  
  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (isOpen) {
      setPack(selectedPackageName || '');
      setTier(initialTier || 'Standard');
      setPassengers(initialPassengers || 1);
      setNotes(initialNotes || '');
      setIsSubmitted(false);
      setErrors({});
    }
  }, [isOpen, selectedPackageName, initialTier, initialPassengers, initialNotes]);

  if (!isOpen) return null;

  // Selected package price
  const selectedPkgObj = DE_PACKAGES.find(p => p.title === pack);
  const basePrice = selectedPkgObj ? selectedPkgObj.price : 6499; // fallback standard starting
  const tierMultiplier = tier === 'Luxury' ? 1.5 : tier === 'Elite' ? 2.0 : 1.0;
  const estimatedPrice = overridePrice || (basePrice * passengers * tierMultiplier);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(phone)) {
      newErrors.phone = 'Please provide a valid 10-digit number';
    }
    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!date) newErrors.date = 'Please pick a travel date';
    if (!pack) newErrors.pack = 'Please select a package/destination';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    // Generate high unique booking reference format: APX-2026-XXXX
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const ref = `APX-2026-${randomSuffix}`;
    setReferenceNum(ref);
    
    // Save to local storage past bookings
    const existingBookings = JSON.parse(localStorage.getItem('apex_bookings') || '[]');
    const newBooking = {
      ref,
      name,
      phone,
      email,
      package: pack,
      date,
      passengers,
      tier,
      notes,
      estimatedPrice,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('apex_bookings', JSON.stringify([newBooking, ...existingBookings]));

    setIsSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const message = `Hello Apex Routes! 🌟

I want to book a travel package through your premium portal.
Booking Details:
- Reference Code: ${referenceNum}
- Selected Tour: ${pack}
- Tier Preference: ${tier} Luxury tier
- Travel Date: ${date}
- Number of Travelers: ${passengers}

My Information:
- Full Name: ${name}
- Contact Phone: ${phone}
- Email Address: ${email}
${notes ? `- Custom Notes: ${notes}` : ''}

Please confirm my premium bookings allocation. Thank you!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/918838539774?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-primary-dark/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative bg-[#0d0933] border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Banner header glow */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-accent-orange via-accent-gold to-accent-orange" />

        {/* Modal Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleBookSubmit} className="p-6 md:p-8">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-accent-gold font-bold">Elite Travel Butler</span>
              <h3 className="font-display font-bold text-2xl text-white">Customize Your Luxury Tour</h3>
              <p className="text-gray-400 text-sm mt-1">Provide your details to initiate customized route tailoring and priority booking.</p>
            </div>

            <div className="space-y-4">
              
              {/* Select Package */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Select Route / Package</label>
                <select
                  value={pack}
                  onChange={(e) => setPack(e.target.value)}
                  className={`w-full bg-white/5 border ${errors.pack ? 'border-red-500' : 'border-white/10'} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent-orange transition-all`}
                >
                  <option value="" disabled className="bg-primary-dark text-gray-400">Choose a package list...</option>
                  {DE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.title} className="bg-primary-dark text-white">
                      {pkg.title} (Starting from ₹{pkg.price.toLocaleString('en-IN')})
                    </option>
                  ))}
                  <option value="Custom Southern Explorer" className="bg-primary-dark text-white">Customized Southern Explorer Route</option>
                  <option value="Tailormade Hill stations Tour" className="bg-primary-dark text-white">Tailormade Hill Stations Tour</option>
                  <option value="South India Road Trip Adventure" className="bg-primary-dark text-white">South India Overland Road Trip Adventure</option>
                </select>
                {errors.pack && <p className="text-red-400 text-xs mt-1">{errors.pack}</p>}
              </div>

              {/* Grid 2 Column Personal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. Aditi Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-accent-orange transition-all`}
                    />
                  </div>
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Phone Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      placeholder="e.g. 88385 39774"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full bg-white/5 border ${errors.phone ? 'border-red-500' : 'border-white/10'} text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-accent-orange transition-all`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Grid 2 Column Logistics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      placeholder="e.g. aditi@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-accent-orange transition-all`}
                    />
                  </div>
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Preferred Departure Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min="2026-06-01"
                      className={`w-full bg-white/5 border ${errors.date ? 'border-red-500' : 'border-white/10'} text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-accent-orange transition-all`}
                    />
                  </div>
                  {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                </div>
              </div>

              {/* Grid 2 Column Booking Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5 flex justify-between">
                    <span>Number of Travelers</span>
                    <span className="text-accent-gold font-extrabold">{passengers} Pax</span>
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={passengers}
                      onChange={(e) => setPassengers(parseInt(e.target.value))}
                      className="col-span-2 accent-accent-orange h-10 cursor-pointer"
                    />
                    <div className="flex items-center justify-center bg-white/5 border border-white/10 rounded-xl text-xs font-bold select-none h-10 text-white">
                      <Users className="w-3.5 h-3.5 text-gray-400 mr-1" />
                      {passengers} Node
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Accommodations Tier</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Standard', 'Luxury', 'Elite'].map((tName) => (
                      <button
                        key={tName}
                        type="button"
                        onClick={() => setTier(tName)}
                        className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all ${
                          tier === tName
                            ? 'bg-accent-orange border-accent-orange text-white shadow-md shadow-accent-orange/15'
                            : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                        }`}
                      >
                        {tName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Extra notes */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1.5">Special Requests / Requirements</label>
                <textarea
                  placeholder="Tell us about special dietary needs, flight pickups, elderly members assistance, customized additions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl p-3 text-xs focus:outline-none focus:border-accent-orange transition-all"
                />
              </div>
            </div>

            {/* Estimated Pricing Summary Card */}
            <div className="mt-6 rounded-2xl bg-white/5 p-4 border border-white/15 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">Estimated Premium Cost</span>
                <span className="text-xl font-black text-white font-display">
                  ₹{estimatedPrice.toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-semibold text-gray-400">INR</span>
                </span>
                <p className="text-[10px] text-gray-500 mt-0.5">*Includes AC transfers and heritage stays</p>
              </div>
              <div className="text-right">
                <div className="bg-accent-gold/10 text-accent-gold text-xs font-bold px-2.5 py-1 rounded-lg border border-accent-gold/20 flex items-center gap-1 inline-flex">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Apex Safe Rates</span>
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="mt-6 flex flex-col md:flex-row gap-3">
              <button
                type="submit"
                className="w-full md:w-3/5 bg-gradient-to-r from-accent-orange to-accent-gold text-white font-bold text-sm py-3 px-6 rounded-xl hover:opacity-90 transform active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Allotment reservation</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full md:w-2/5 border border-white/10 hover:bg-white/5 text-gray-300 font-bold text-sm py-3 px-6 rounded-xl transition-all"
              >
                Discard details
              </button>
            </div>
          </form>
        ) : (
          /* Custom Boarding Pass Airline ticket receipt */
          <div className="p-6 md:p-8 text-center bg-[#070425] animate-fade-in">
            <div className="w-16 h-16 bg-green-500/15 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            
            <h3 className="font-display font-black text-2xl text-white">Your Boarding Route is Reserved!</h3>
            <p className="text-gray-400 text-sm mt-1 max-w-md mx-auto">
              Our travel specialists have drafted your routes itinerary. Your premium priority reservation is secured under reference below.
            </p>

            {/* Interactive Ticket Pass visual design */}
            <div className="my-6 max-w-md mx-auto bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative shadow-lg">
              
              {/* Ticket header */}
              <div className="p-4 border-b border-dashed border-white/10 bg-primary-medium/25 flex items-center justify-between text-left">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-accent-gold" />
                  <span className="text-xs font-black tracking-wider uppercase text-white font-display">Apex Boarding Pass</span>
                </div>
                <span className="text-xs font-mono font-bold text-accent-orange bg-accent-orange/10 px-2 py-0.5 rounded-full border border-accent-orange/20">
                  {referenceNum}
                </span>
              </div>

              {/* Scalloped ticket punch cutouts left & right */}
              <div className="absolute top-[48px] -left-3 w-6 h-6 rounded-full bg-[#0d0933] border border-white/10" />
              <div className="absolute top-[48px] -right-3 w-6 h-6 rounded-full bg-[#0d0933] border border-white/10" />

              {/* Ticket Body info */}
              <div className="p-5 text-left grid grid-cols-2 gap-y-4 gap-x-2 text-xs">
                <div>
                  <span className="text-[10px] uppercase text-gray-400 font-bold block">Exclusive Guest</span>
                  <span className="text-sm font-semibold text-white block truncate">{name}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-gray-400 font-bold block">Assigned Package</span>
                  <span className="text-sm font-semibold text-white block truncate">{pack}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-gray-400 font-bold block">Travel Date</span>
                  <span className="text-sm font-semibold text-white block">{date}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-gray-400 font-bold block">Logistics Specs</span>
                  <span className="text-sm font-semibold text-white block">{passengers} Pax • {tier} Class</span>
                </div>
                
                {/* Horizontal Divider */}
                <div className="col-span-2 border-t border-white/5 my-1" />
                
                <div className="col-span-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block">Allotment Price</span>
                    <span className="text-base font-black text-accent-gold font-display">₹{estimatedPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] block text-green-400 font-bold">STATUS: CONFIRMED</span>
                    <span className="text-[9px] text-gray-400">Guaranteed Priority Rate</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live WhatsApp Forward & close actions */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <button
                type="button"
                onClick={handleWhatsAppRedirect}
                className="w-full sm:w-2/3 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-3 px-5 rounded-xl transition-all shadow-lg shadow-green-600/15 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Shoot WhatsApp Confirmation</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-1/3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-semibold text-sm py-3 px-5 rounded-xl transition-all"
              >
                Done
              </button>
            </div>
            
            <p className="text-[10px] text-gray-500 mt-4 leading-relaxed max-w-sm mx-auto">
              Clicking "Shoot WhatsApp" transfers your pass details automatically to our round-the-clock booking team desk for final flight alignments.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

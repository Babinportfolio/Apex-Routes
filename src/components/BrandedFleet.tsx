/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Car, Users, Sparkles, Image as ImageIcon, Check, RefreshCw, UploadCloud, Info } from 'lucide-react';

interface BrandedFleetProps {
  onSelectVehicleForCustomizer: (vehicleName: string) => void;
}

export default function BrandedFleet({ onSelectVehicleForCustomizer }: BrandedFleetProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'sedan' | 'suv' | 'coach'>('all');
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  // Default clean, premium high-res vehicle fallback images that won't block or break
  const defaultFleetCars = [
    // Sedans
    {
      name: 'Suzuki Ciaz',
      category: 'sedan',
      tagline: 'Premium Spacious Executive Sedan',
      image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=700&q=80',
      fallback: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=700&q=80',
      capacity: '4+1 Pax'
    },
    {
      name: 'Toyota Etios',
      category: 'sedan',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=700&q=80',
      fallback: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=700&q=80',
      capacity: '4+1 Pax'
    },
    {
      name: 'Swift Dzire',
      category: 'sedan',
      image: '/pexels-badborders-138433400-10286399.jpg',
      fallback: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=700&q=80',
      capacity: '4+1 Pax'
    },
    {
      name: 'Toyota Glanza',
      category: 'sedan',
      image: '/Toyota Glanza.jpg',
      fallback: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=700&q=80',
      capacity: '4+1 Pax'
    },

    // SUVs
    {
      name: 'Toyota Innova',
      category: 'suv',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80',
      fallback: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80',
      capacity: '7 Pax'
    },
    {
      name: 'Innova Crysta',
      category: 'suv',
      image: '/crysta.jpg.jpg',
      fallback: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=700&q=80',
      capacity: '7 Pax'
    },
    {
      name: 'Suzuki Ertiga',
      category: 'suv',
      image: '/ertiga.jpg.jpg',
      fallback: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80',
      capacity: '6+1 Pax'
    },
    {
      name: 'Toyota Rumion',
      category: 'suv',
      image: '/Rumion.avif',
      fallback: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80',
      capacity: '7 Pax'
    },

    // Tourers / Coaches
    {
      name: 'Tempo Traveller',
      category: 'coach',
      image: '/Tempo-Traveler.webp',
      fallback: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=700&q=80',
      capacity: '12-14 Pax'
    },
    {
      name: 'Tata Marcopolo',
      category: 'coach',
      image: '/tata-marcopolo.webp',
      fallback: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80',
      capacity: '18-22 Pax'
    },
    {
      name: 'Benz Tourister',
      category: 'coach',
      image: '/mercedes-benz-sprinter-black-luxury-shuttle-.webp',
      fallback: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=700&q=80',
      capacity: '10-12 Pax'
    }
  ];

  // Load custom images from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('family_fleet_custom_images');
      if (stored) {
        setCustomImages(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error parsing custom fleet images:', e);
    }
  }, []);

  // Update a single custom vehicle image URL
  const handleUpdateImage = (vehicleName: string, url: string) => {
    const updated = { ...customImages, [vehicleName]: url };
    setCustomImages(updated);
    try {
      localStorage.setItem('family_fleet_custom_images', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Reset all custom local overrides
  const handleResetAll = () => {
    setCustomImages({});
    try {
      localStorage.removeItem('family_fleet_custom_images');
    } catch (e) {
      console.error(e);
    }
  };

  // Construct final current list matching defaults with any saved overrides
  const fleetCars = defaultFleetCars.map(car => ({
    ...car,
    image: customImages[car.name] || car.image
  }));

  const filteredCars = activeCategory === 'all'
    ? fleetCars
    : fleetCars.filter(car => car.category === activeCategory);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="family-fleet" className="py-20 bg-gradient-to-b from-[#03001e] to-[#05022a] relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-orange/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 text-left max-w-5xl mx-auto">
          <div>
            <h2 className="font-display font-black text-3xl text-white tracking-tight leading-tight">
              Our Family Fleet
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleScroll('left')}
              className="p-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="p-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category filtering pills removed as requested */}

        {/* Scrollable container with slider cards */}
        <div className="relative max-w-5xl mx-auto mb-10">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredCars.map((car, idx) => (
              <div
                key={car.name}
                onClick={() => onSelectVehicleForCustomizer(car.name)}
                className="flex-shrink-0 w-80 sm:w-[420px] snap-start group relative rounded-2xl overflow-hidden border border-white/10 hover:border-accent-orange/50 transition-all duration-300 cursor-pointer shadow-xl"
              >
                {/* Photo layout */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    referrerPolicy="no-referrer"
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                    onError={(e) => {
                      if (car.fallback && e.currentTarget.src !== car.fallback) {
                        e.currentTarget.src = car.fallback;
                      }
                    }}
                  />
                  
                  {/* Premium shading vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-10" />

                  {/* Name overlaid on image bottom */}
                  <div className="absolute bottom-5 left-5 right-5 z-20 text-left">
                    <span className="text-[10px] font-black text-accent-gold uppercase tracking-widest block mb-1.5 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-accent-orange" />
                      <span>{car.category === 'coach' ? 'Luxury Group Coach' : car.category === 'sedan' ? 'Private Comfort Sedan' : 'VIP Family SUV'}</span>
                    </span>
                    <h3 className="font-display font-black text-xl md:text-2xl text-white tracking-tight leading-none group-hover:text-accent-orange transition-colors">
                      {car.name}
                    </h3>
                    <p className="text-[10.5px] text-gray-300 mt-1.5 font-medium line-clamp-1 group-hover:text-white transition-colors">
                      {car.tagline}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subtitle text / Call to action */}
        <div className="flex flex-col items-center gap-4 text-center max-w-2xl mx-auto">
          <p className="text-[11px] text-gray-400">
            ◄ Swipe or use arrows to view our {filteredCars.length} model options. Click any card to instantly select it. ►
          </p>

          {/* Interactive tools for manual configurations */}
          <div className="mt-4 flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setShowConfigurator(!showConfigurator)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-all cursor-pointer shadow-lg hover:border-accent-gold/50"
            >
              <ImageIcon className="w-4 h-4 text-accent-orange" />
              <span>{showConfigurator ? 'Hide Live Image Configurator' : '🔧 Paste Custom Vehicle URLs & Upload Guide'}</span>
            </button>
            {Object.keys(customImages).length > 0 && (
              <button
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-red-500/20 bg-red-950/20 hover:bg-red-950/40 text-red-300 text-xs font-bold transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset overriden images</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Configurator & Instructions Hub */}
        {showConfigurator && (
          <div className="mt-8 p-6 sm:p-8 bg-white/[0.02] border border-white/10 rounded-2xl text-left max-w-4xl mx-auto animate-fadeIn backdrop-blur-md">
            
            <div className="flex items-start gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent-orange/10 text-accent-gold">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white">Live URL Studio & Custom Asset Guide</h4>
                <p className="text-xs text-gray-400 mt-1">
                  You can paste custom web image links to preview them instantly in this app. You'll also find the step-by-step developer guide below to lock them into the permanent source files.
                </p>
              </div>
            </div>

            {/* Quick Live Preview Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {defaultFleetCars.map(car => (
                <div key={car.name} className="p-4 bg-white/[0.03] border border-white/5 rounded-xl flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-200">{car.name}</span>
                    <span className="text-[10px] text-gray-500 px-2 py-0.5 bg-white/5 rounded capitalize font-mono">{car.category}</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Paste clean direct image url..."
                      value={customImages[car.name] || ''}
                      onChange={(e) => handleUpdateImage(car.name, e.target.value)}
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-accent-gold"
                    />
                    {(customImages[car.name] && customImages[car.name] !== car.image) && (
                      <div className="p-2 rounded-lg bg-green-950/20 border border-green-500/20 text-green-400">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Step-by-Step Manual Image Guide */}
            <div className="border-t border-white/10 pt-6">
              <h5 className="text-xs font-black uppercase text-accent-gold tracking-widest mb-3 flex items-center gap-1.5">
                <UploadCloud className="w-4 h-4" />
                <span>How to Add Your Own Local Files Manually</span>
              </h5>
              
              <ul className="space-y-3 text-xs text-gray-300">
                <li className="flex gap-2.5 items-start">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/10 text-white font-bold text-[10px] shrink-0 mt-0.5">1</span>
                  <span>
                    <strong>Upload your image files:</strong> Drop your photos directly into the <code className="bg-black/40 text-accent-gold px-1.5 py-0.5 rounded text-[11px] font-mono">public</code> folder of your codebase. (e.g., name them <code className="bg-black/40 text-gray-300 px-1 py-0.5 rounded text-[11px] font-mono">crysta.jpg</code>, <code className="bg-black/40 text-gray-300 px-1 py-0.5 rounded text-[11px] font-mono">ertiga.jpg</code>, etc.).
                  </span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/10 text-white font-bold text-[10px] shrink-0 mt-0.5">2</span>
                  <span>
                    <strong>Link them to the fleet profiles:</strong> Open the file <code className="bg-black/40 text-accent-gold px-1.5 py-0.5 rounded text-[11px] font-mono">/src/components/BrandedFleet.tsx</code> inside the code explorer sidebar.
                  </span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/10 text-white font-bold text-[10px] shrink-0 mt-0.5">3</span>
                  <span>
                    <strong>Update the image paths:</strong> Locate the vehicle definitions array at the top of the file, and replace the <code className="bg-black/40 text-white px-1.5 py-0.5 rounded text-[11px] font-mono">image</code> value with the absolute path corresponding to your public folder (e.g. use <code className="bg-black/40 text-accent-orange px-1.5 py-0.5 rounded font-mono">"/crysta.jpg"</code> instead of the web link).
                  </span>
                </li>
              </ul>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Star, Eye, Calendar, Coffee, Car, MapPin, Search, ArrowUpDown, ChevronRight, Briefcase, Filter } from 'lucide-react';
import { DE_PACKAGES } from '../data';
import { Package } from '../types';

interface PackageSectionProps {
  onSelectPackage: (packageName: string) => void;
  filterDestinationName: string | null;
  onClearDestFilter: () => void;
}

export default function PackageSection({ onSelectPackage, filterDestinationName, onClearDestFilter }: PackageSectionProps) {
  // Filter package matching destination incoming selection
  const sortedPackages = DE_PACKAGES.filter((p) => {
    return !filterDestinationName || 
           p.destinations.some(d => d.toLowerCase().includes(filterDestinationName.toLowerCase())) ||
           p.title.toLowerCase().includes(filterDestinationName.toLowerCase());
  });

  return (
    <section id="packages" className="py-20 bg-gradient-to-b from-[#040121] via-[#090533] to-[#03001e] relative overflow-hidden">
      
      {/* Visual lighting blobs */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-accent-orange/5 blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-primary-light/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title elements */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Our South India Packages
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            All-inclusive boutique routes designed specifically for couples, families, and adventure seekers. Features handpicked grand resorts and trusted mountain pilots.
          </p>
        </div>

        {/* Selected Destination Filter Banner Alert */}
        {filterDestinationName && (
          <div className="mb-8 p-4 rounded-2xl bg-accent-orange/10 border border-accent-orange/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center gap-2 text-sm text-gray-200">
              <MapPin className="w-5 h-5 text-accent-orange animate-bounce" />
              <span>
                Filtering custom packages covering: <strong className="text-white font-extrabold font-display">"{filterDestinationName}"</strong>
              </span>
            </div>
            <button
              onClick={onClearDestFilter}
              className="text-xs font-extrabold text-accent-gold hover:text-white px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer"
            >
              Show All 6 Packages
            </button>
          </div>
        )}

        {/* Filters and Search Console removed as requested */}

        {/* Packages Cards Grid Layout inside catalog */}
        {sortedPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="group bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image layout container */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  
                  {/* Photo */}
                  <img
                    referrerPolicy="no-referrer"
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                  />

                  {/* Shading bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040121] via-transparent to-black/25 z-10" />



                  {/* Rating Label top right */}
                  <div className="absolute top-4 right-4 z-20 bg-primary-dark/85 backdrop-blur-sm px-2.5 py-1 rounded-xl border border-white/10 flex items-center gap-1 shadow-md">
                    <Star className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
                    <span className="text-xs font-extrabold text-white">{pkg.rating}</span>
                    <span className="text-[10px] text-gray-400 font-medium">({pkg.reviewsCount})</span>
                  </div>
                </div>

                {/* Content body layout */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-2 leading-snug group-hover:text-accent-gold transition-colors">
                      {pkg.title}
                    </h3>
                    
                    <p className="text-xs text-justify text-gray-400 leading-relaxed mb-4 line-clamp-1">
                      {pkg.description}
                    </p>

                    {/* Inclusive Bullet Highlights list */}
                    <div className="space-y-2 mb-6">
                      <p className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider">Premium Package Inclusions</p>
                      <div className="grid grid-cols-1 gap-1.5 text-xs">
                        {pkg.facilities.slice(0, 3).map((facility, i) => (
                          <div key={i} className="flex items-center gap-2 text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-orange" />
                            <span className="truncate">{facility}</span>
                          </div>
                        ))}
                        {pkg.facilities.length > 3 && (
                          <div className="text-[10px] text-accent-gold font-semibold italic pl-3.5">
                            + {pkg.facilities.length - 3} auxiliary premium additions included
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                   {/* Bottom Rate & CTA */}
                   <div className="pt-5 border-t border-white/5 flex items-center justify-between gap-2 mt-4">
                     <div>
                       <span className="text-[10px] text-gray-500 font-bold uppercase block leading-none">Family Tour Rate</span>
                       <div className="flex items-baseline gap-1 mt-1">
                         <span className="text-sm font-black text-accent-gold uppercase font-display tracking-wide">Customizable</span>
                       </div>
                     </div>
 
                     <button
                       onClick={() => onSelectPackage(pkg.title)}
                       className="bg-gradient-to-tr from-accent-orange to-accent-gold hover:opacity-90 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md cursor-pointer transition-all flex items-center gap-1.5 transform hover:-translate-y-0.5 active:scale-95"
                     >
                       <span>Customize & Enquire</span>
                       <ChevronRight className="w-3.5 h-3.5" />
                     </button>
                   </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search results status screen fallback content inside packages */
          <div className="text-center py-16 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl max-w-xl mx-auto">
            <span className="text-3xl">🧳</span>
            <h4 className="font-display font-bold text-base text-white mt-3">No matching packages found</h4>
            <p className="text-xs text-gray-400 mt-1.5 px-6">
              We couldn't locate pre-mapped packages representing your selection. Don't worry! We design entirely tailor-made travel maps starting from ₹12,000.
            </p>
            <button
              onClick={onClearDestFilter}
              className="mt-4 bg-accent-orange text-white text-xs font-bold px-4 py-2 rounded-lg"
            >
              View all signature packages
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

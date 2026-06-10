/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Eye, X, ChevronLeft, ChevronRight, Grid, Compass } from 'lucide-react';
import { DE_GALLERY } from '../data';

export default function GallerySection() {
  const [activeTag, setActiveTag] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tags = ['All', 'Hills', 'Houseboats', 'Temples', 'Beaches'];

  // Filter gallery items
  const filteredGallery = DE_GALLERY.filter((item) => {
    return activeTag === 'All' || item.tag === activeTag;
  });

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      const idx = prev !== null ? prev : 0;
      return (idx - 1 + filteredGallery.length) % filteredGallery.length;
    });
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      const idx = prev !== null ? prev : 0;
      return (idx + 1) % filteredGallery.length;
    });
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-[#0d0933] to-[#03001e] relative overflow-hidden">
      
      {/* Visual lighting spots */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-primary-light/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Captured Moments
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Live snippets documented by our premium guests traversing tea slopes, historical temple spires, and peaceful backwater lagoons.
          </p>
        </div>

        {/* Gallery Tag selection filter pills */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-4 scrollbar-none">
          {tags.map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-accent-orange border-accent-orange text-white shadow-lg'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* CSS Bento grid gallery layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group relative bg-[#040121] border border-white/10 rounded-2xl overflow-hidden aspect-[4/3] shadow-lg cursor-pointer hover:border-accent-orange transition-all duration-300"
            >
              {/* Photo component */}
              <img
                referrerPolicy="no-referrer"
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-500 pointer-events-none select-none"
              />

              {/* Black mask overlay appearing dynamic on active hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-5" />

              {/* Text content layout sliding slightly up */}
              <div className="absolute z-20 bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-transform duration-300">
                <h4 className="font-display font-bold text-sm text-white mt-1 flex items-center justify-between">
                  <span>{item.title}</span>
                  <Eye className="w-4 h-4 text-accent-orange shrink-0" />
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Full screen interactive Lightbox Modal popup */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-110 bg-primary-dark/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close button lightbox */}
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              onClick={() => setLightboxIndex(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Chevron overlay slider link */}
            <button
              onClick={handlePrevImage}
              className="absolute left-4 w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox responsive photo image stage frame */}
            <div
              className="max-w-4xl max-h-[80vh] overflow-hidden rounded-2xl border border-white/10 relative bg-black/40 shadow-2xl flex flex-col justify-end"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                referrerPolicy="no-referrer"
                src={filteredGallery[lightboxIndex].image}
                alt={filteredGallery[lightboxIndex].title}
                className="w-full max-h-[75vh] object-contain select-none"
              />

              {/* Bottom detail descriptors label */}
              <div className="p-4 bg-primary-dark/80 backdrop-blur-md text-left flex items-center justify-between border-t border-white/10 w-full">
                <div>
                  <span className="text-[10px] text-accent-gold font-mono uppercase tracking-widest">{filteredGallery[lightboxIndex].tag} SNAP</span>
                  <h4 className="font-display font-semibold text-sm text-gray-200 mt-1">{filteredGallery[lightboxIndex].title}</h4>
                </div>
                <span className="text-xs text-gray-500 font-mono">
                  {lightboxIndex + 1} of {filteredGallery.length}
                </span>
              </div>
            </div>

            {/* Right Chevron overlay slider link */}
            <button
              onClick={handleNextImage}
              className="absolute right-4 w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

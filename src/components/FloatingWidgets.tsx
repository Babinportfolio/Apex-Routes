/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Instagram, ArrowUp } from 'lucide-react';

export default function FloatingWidgets() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div id="floating-actions" className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3 select-none">
      
      {/* Scroll to top button action */}
      {showScroll && (
        <button
          onClick={handleScrollToTop}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white border border-white/10 flex items-center justify-center transition-all shadow-md group transform active:scale-95 cursor-pointer backdrop-blur-md"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Instagram Floating Icon Link */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-lg transform hover:-translate-y-1 transition-all group"
        title="Follow us on Instagram"
      >
        <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </a>

      {/* Phone Dial Hotline Floating */}
      <a
        href="tel:+918838539774"
        className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-lg transform hover:-translate-y-1 transition-all group"
        title="Call our Travel Desk"
      >
        <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </a>

      {/* Real pulsing WhatsApp Floating Main Action */}
      <a
        href="https://wa.me/918838539774?text=Hello%20Apex%20Routes%21%20I%20want%20to%20enquire%20about%20your%20premium%20South%20India%20tour%20packages."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-2xl transform hover:-translate-y-1.5 transition-all relative group cursor-pointer"
        title="Quick WhatsApp Enquiry Center"
      >
        {/* Pulsing ring halo around WhatsApp */}
        <span className="absolute -inset-1.5 bg-green-500/25 rounded-full animate-ping pointer-events-none" />

        <MessageSquare className="w-7 h-7 fill-white text-green-500 group-hover:scale-105 transition-transform" />
      </a>
    </div>
  );
}

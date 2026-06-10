/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MapPin, ArrowRight, Route, Clock, ShieldAlert, Sparkles, Navigation } from 'lucide-react';
import { DE_ROUTES } from '../data';
import { RouteMapData } from '../types';

interface InteractiveRouteMapProps {
  onSelectRoutePkg: (packageName: string) => void;
}

export default function InteractiveRouteMap({ onSelectRoutePkg }: InteractiveRouteMapProps) {
  const [selectedRouteId, setSelectedRouteId] = useState('route-temple');
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Find currently active route
  const activeRoute = DE_ROUTES.find(r => r.id === selectedRouteId) || DE_ROUTES[0];

  useEffect(() => {
    // Reset active node to first node when route swaps, triggers brief animation state
    setActiveNodeIndex(0);
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 800);
    return () => clearTimeout(timer);
  }, [selectedRouteId]);

  // Periodic slow pulse animation for active nodes
  const activeNodeData = activeRoute.destinations[activeNodeIndex] || activeRoute.destinations[0];

  return (
    <section id="routes" className="py-20 bg-gradient-to-b from-[#03001e] via-[#090533] to-[#0d0933] relative overflow-hidden">
      
      {/* Ancient map grid vector backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />
      
      {/* Glassy mountain blur elements */}
      <div className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-accent-orange/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 rounded-full bg-primary-light/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Popular Travel Trails
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Select a tailored corridor below to trace real-time scenic transfers, local halts, and luxury landmarks connected beautifully through South India.
          </p>
        </div>

        {/* Route Selector Tabs Desktop & Mobile Slider */}
        <div className="flex flex-nowrap md:grid md:grid-cols-4 gap-3 overflow-x-auto pb-4 md:pb-0 mb-12 scrollbar-none">
          {DE_ROUTES.map((route) => {
            const isSelected = route.id === selectedRouteId;
            return (
              <button
                key={route.id}
                onClick={() => setSelectedRouteId(route.id)}
                className={`flex-none w-[260px] md:w-auto p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white/[0.07] border-accent-orange shadow-lg shadow-accent-orange/10'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-gray-400 font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-accent-gold" />
                    {route.duration.split(' ')[0]} Days
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm text-white">{route.name}</h4>
                <p className="text-[11px] text-gray-500 mt-1 truncate">
                  {route.destinations.map(d => d.name).join(' → ')}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Map Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Map canvas screen left (7 columns) */}
          <div className="lg:col-span-7 bg-[#0b072c] border border-white/10 rounded-3xl p-6 md:p-8 relative h-[420px] sm:h-[480px] shadow-inner overflow-hidden flex flex-col justify-between">
            
            {/* Mountain Grid blueprint watermark texture */}
            <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
              <svg className="w-5/6 h-5/6 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated Mountains path vector */}
                <path d="M 0 80 Q 20 40, 40 85 Q 60 30, 80 80 T 100 70" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                <path d="M 10 90 Q 30 70, 50 85 Q 70 50, 90 90" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" strokeDasharray="3 3" />
              </svg>
            </div>

            {/* Compass rose decorative overlay */}
            <div className="absolute top-6 right-6 w-14 h-14 border border-white/10 rounded-full flex items-center justify-center text-gray-500 opacity-40 animate-spin-slow">
              <div className="text-[10px] absolute -top-1 font-bold">N</div>
              <div className="text-[10px] absolute -bottom-1 font-bold">S</div>
              <div className="text-[10px] absolute -left-1.5 font-bold">W</div>
              <div className="text-[10px] absolute -right-1 font-bold">E</div>
              <Navigation className="w-4 h-4 rotate-45 text-accent-orange" />
            </div>

            {/* Stage title */}
            <div className="relative z-10 self-start">
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Active Corridor Path</span>
              <p className="text-gray-200 text-xs font-semibold">{activeRoute.name}</p>
            </div>

            {/* Connection SVG Line canvas */}
            <div className="absolute inset-0">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                
                {/* Glowing neon shadow path */}
                <path
                  d={activeRoute.path}
                  fill="none"
                  stroke="#ff5722"
                  strokeWidth="2.5"
                  className="opacity-15 blur-[4px]"
                  style={{
                    transition: 'd 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                />

                {/* Animated traveling light dot path */}
                <path
                  d={activeRoute.path}
                  fill="none"
                  stroke="url(#routeGradient)"
                  strokeWidth="1.5"
                  strokeDasharray="4, 4"
                  className="animate-[dash_12s_linear_infinite]"
                  style={{
                    transition: 'd 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                />

                {/* Gradient Definition */}
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff5722" />
                    <stop offset="50%" stopColor="#f39c12" />
                    <stop offset="100%" stopColor="#ff5722" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Travel nodes pins layout container */}
            <div className="absolute inset-0">
              {activeRoute.destinations.map((node, index) => {
                const isActive = index === activeNodeIndex;
                return (
                  <div
                    key={node.name}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-500 cursor-pointer"
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    onClick={() => setActiveNodeIndex(index)}
                  >
                    
                    {/* Ring Pulse Glow */}
                    {isActive && (
                      <span className="absolute -inset-4 rounded-full bg-accent-orange/20 animate-ping" />
                    )}

                    {/* Circular Destination Photo dot */}
                    <div className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
                      isActive
                        ? 'border-accent-orange scale-110 shadow-lg shadow-accent-orange/30 shadow-red-500/20'
                        : 'border-white/20 hover:border-white/50 hover:scale-105'
                    }`}>
                      <img
                        referrerPolicy="no-referrer"
                        src={node.image}
                        alt={node.name}
                        className="w-full h-full object-cover select-none"
                      />
                      
                      {/* Node index overlay */}
                      <span className="absolute bottom-0 right-0 bg-primary-dark/80 text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-tl text-accent-gold">
                        {index + 1}
                      </span>
                    </div>

                    {/* Floating pinpoint tag */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary-dark/95 border border-white/10 px-2.5 py-0.5 rounded-lg shadow-xl pointer-events-none transition-opacity duration-300">
                      <span className="text-[10px] text-white font-bold whitespace-nowrap block">{node.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive guidelines alert footer */}
            <div className="relative z-10 self-end bg-primary-dark/60 border border-white/5 py-1.5 px-3 rounded-lg text-[10px] text-gray-400 font-sans flex items-center gap-1.5 backdrop-blur-sm select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span>Tap pins on the route to preview halt information and logistics detailings.</span>
            </div>
          </div>

          {/* Node detail display card right (5 columns) */}
          <div className={`lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full min-h-[420px] backdrop-blur-md relative overflow-hidden transition-all duration-500 ${
            isAnimating ? 'opacity-30 translate-y-4' : 'opacity-100 translate-y-0'
          }`}>
            <div className="space-y-6">
              
              {/* Highlight route badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-accent-gold font-bold tracking-widest uppercase flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Halt {activeNodeIndex + 1} of {activeRoute.destinations.length}
                </span>
                <span className="text-xs text-gray-400 font-medium">Coordinate Secured</span>
              </div>

              {/* Large beautiful halt name */}
              <div>
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block">Featured Destination Point</span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-1 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-accent-orange" />
                  {activeNodeData.name}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mt-3">
                  {activeNodeData.description}
                </p>
              </div>

              {/* Path Flow indicators */}
              <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col gap-2.5 text-xs">
                <span className="text-gray-400 font-bold uppercase tracking-wider text-[10px]">Segment Route Flow</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {activeRoute.destinations.map((d, dIdx) => (
                    <div key={d.name} className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        dIdx === activeNodeIndex
                          ? 'bg-accent-orange text-white'
                          : 'bg-white/5 text-gray-400'
                      }`}>
                        {d.name}
                      </span>
                      {dIdx < activeRoute.destinations.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Package Redirect */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <button
                onClick={() => onSelectRoutePkg(activeRoute.name)}
                className="w-full bg-accent-orange hover:bg-accent-orange-hover text-white font-bold text-sm py-3 px-5 rounded-xl transition-all shadow-lg hover:shadow-accent-orange/15 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded keyframe path styling for moving dotted motion */}
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -40;
          }
        }
        .animate-spin-slow {
          animation: spin 30s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

'use client';

import React from 'react';
import { Building2, Home, Landmark, Shield, Layers, Activity } from 'lucide-react';

export function TrustedBy() {
  const logos = [
    { name: 'APEX AGENCY GROUP', icon: Home },
    { name: 'STERLING DEVELOPMENTS', icon: Building2 },
    { name: 'OAKWOOD & CO.', icon: Landmark },
    { name: 'VANGUARD BROKERAGE', icon: Shield },
    { name: 'HORIZON PROPERTIES', icon: Layers },
    { name: 'MERIDIAN RESIDENTIAL', icon: Activity },
  ];

  // Duplicate the list to ensure a seamless infinite loop
  const marqueeLogos = [...logos, ...logos, ...logos];

  return (
    <section className="bg-zinc-50 border-y border-zinc-150 py-10 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <p className="text-[11px] font-bold font-mono tracking-widest text-zinc-400 uppercase">
          TRUSTED BY MODERN LEADERS ACROSS SECTORS
        </p>
      </div>

      <div className="relative w-full flex items-center">
        {/* Soft fading overlays on the edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-50 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee gap-16 py-2">
          {marqueeLogos.map((logo, index) => {
            const Icon = logo.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2.5 text-zinc-500 hover:text-black transition-colors duration-300 shrink-0"
              >
                <Icon className="h-5 w-5 stroke-[1.8]" />
                <span className="text-sm font-bold font-mono tracking-wider">{logo.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

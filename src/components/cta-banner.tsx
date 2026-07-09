'use client';

import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTABannerProps {
  onBookDemo: () => void;
}

export function CTABanner({ onBookDemo }: CTABannerProps) {
  return (
    <section className="py-24 bg-white select-none relative">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Dark Premium Banner Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-zinc-950 text-white rounded-[40px] p-8 md:p-16 text-center space-y-8 relative overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.15)]"
        >
          {/* Decorative glowing blurs */}
          <div className="absolute top-[-20%] left-[-10%] w-[350px] h-[350px] bg-lime-accent/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[350px] h-[350px] bg-lime-accent/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Icon */}
          <div className="flex justify-center">
            <div className="h-12 w-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-lime-accent">
              <Sparkles className="h-6 w-6 animate-pulse" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Every missed call is a <br className="hidden sm:inline" />
              <span className="text-lime-accent relative inline-block">
                missed commission
              </span>
              .
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-normal max-w-md mx-auto leading-relaxed">
              Stop letting competitor agents win the speed-to-lead race. Let State AI answer every property lead instantly, 24/7.
            </p>
          </div>

          {/* Button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={onBookDemo}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold bg-lime-accent text-black border border-black/10 shadow-lg cursor-pointer transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Book Your Demo
              <Calendar className="h-5 w-5 text-black" />
            </button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Testimonials() {
  const testimonials = [
    {
      quote: "State AI has completely transformed how our brokerage handles inbound leads. We went from answering about 40% of calls to 100% instantly. We booked 22 viewings in the first week alone, completely hands-free.",
      author: "Sarah Jenkins",
      role: "Principal Broker",
      company: "Sterling Estates",
      rating: 5,
    },
    {
      quote: "As a luxury property developer, we get hundreds of calls weekly. The buyer qualification feature filters out the looky-loos, ensuring our sales agents only spend time with pre-approved, serious buyers. The WhatsApp integration is flawless.",
      author: "Rahees Ahmad",
      role: "Director of Sales",
      company: "Meridian Heights",
      rating: 5,
    },
    {
      quote: "We synced State AI directly with our HubSpot CRM. Now, every single conversation is summarized, transcribed, and logged in real-time. The lead scoring is incredibly accurate—our agents know exactly who to follow up with first.",
      author: "Michael Chang",
      role: "Founder & Owner",
      company: "Apex Realty Group",
      rating: 5,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  const slideVariants = {
    enter: (dir: string) => ({
      x: dir === 'right' ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: string) => ({
      x: dir === 'right' ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 bg-zinc-50 select-none relative border-y border-zinc-150 overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        <div className="flex justify-center mb-6">
          <Quote className="h-12 w-12 text-lime-accent fill-lime-accent/20" />
        </div>

        {/* Sliding Testimonial Card */}
        <div className="min-h-[250px] flex items-center justify-center relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Rating stars */}
              <div className="flex justify-center gap-1" role="img" aria-label="5 out of 5 stars">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 text-black fill-black" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-xl md:text-2xl font-medium text-black leading-relaxed max-w-3xl mx-auto">
                &ldquo;{current.quote}&rdquo;
              </p>

              {/* Author Metadata */}
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-black">{current.author}</h4>
                <p className="text-xs text-zinc-550 font-mono">
                  {current.role} at <span className="text-black font-semibold">{current.company}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={handlePrev}
            className="h-11 w-11 rounded-full bg-white border border-zinc-200 shadow-md flex items-center justify-center text-black hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {testimonials.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-6 bg-black' : 'w-1.5 bg-zinc-300'
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="h-11 w-11 rounded-full bg-white border border-zinc-200 shadow-md flex items-center justify-center text-black hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}

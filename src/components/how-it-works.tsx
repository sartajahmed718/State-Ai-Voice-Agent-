'use client';

import React from 'react';
import { PhoneCall, Volume2, UserCheck, CalendarCheck, RefreshCw, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Lead Calls',
      desc: 'A prospect dials your listing number from Zillow, sign riders, Facebook Ads, or your website.',
      icon: PhoneCall,
    },
    {
      step: '02',
      title: 'AI Answers',
      desc: 'Your designated AI Voice Agent answers on the first ring, 24/7. No wait times or voicemails.',
      icon: Volume2,
    },
    {
      step: '03',
      title: 'AI Qualifies',
      desc: 'Alex chats naturally to verify their budget, search timeline, and pre-approval letter.',
      icon: UserCheck,
    },
    {
      step: '04',
      title: 'Appointment Booked',
      desc: 'The agent checks your calendar and locks in a viewing slot, sending calendar invites to both parties.',
      icon: CalendarCheck,
    },
    {
      step: '05',
      title: 'CRM Updated',
      desc: 'Full transcripts, summary notes, and lead scores are instantly pushed into HubSpot or Salesforce.',
      icon: RefreshCw,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white select-none relative">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-zinc-400 uppercase">
            THE PIPELINE FLOW
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
            How State AI works in 5 simple stages.
          </h2>
          <p className="text-zinc-550 text-base md:text-lg max-w-xl">
            From the moment a lead calls to the moment the viewing is synced in your database—completely hands-free.
          </p>
        </div>

        {/* Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-lime-accent/10 via-lime-accent to-zinc-200 -z-10" />

          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col items-start space-y-4 relative group"
              >
                {/* Step Circle Header */}
                <div className="flex md:flex-col lg:flex-row items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-white border-2 border-zinc-250 flex items-center justify-center text-black group-hover:border-lime-accent transition-all duration-300 relative shadow-sm">
                    <Icon className="h-5.5 w-5.5" />
                    
                    {/* Tiny Step Number */}
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-black text-white font-mono text-[9px] font-bold flex items-center justify-center">
                      {st.step}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2 pt-2 pr-2">
                  <h3 className="text-base font-extrabold text-black group-hover:text-black">
                    {st.title}
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                    {st.desc}
                  </p>
                </div>

                {/* Step connector arrow (Mobile only) */}
                {idx < 4 && (
                  <div className="md:hidden w-full flex justify-center py-2 text-zinc-300 font-bold">
                    ↓
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Full Guide Link Button */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/guide"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zinc-250 bg-black text-white hover:bg-zinc-900 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <span>Full Guide</span>
            <ArrowRight className="h-4 w-4 text-lime-accent" />
          </Link>
        </div>

      </div>
    </section>
  );
}

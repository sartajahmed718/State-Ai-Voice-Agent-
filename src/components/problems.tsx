'use client';

import React from 'react';
import { PhoneOff, Clock, UserMinus, RefreshCcw, UserCheck, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

export function Problems() {
  const problems = [
    {
      id: '01',
      title: 'Missed Calls',
      stat: '62% Unanswered',
      desc: 'Most inbound property calls go to voicemail during viewings or after-hours, costing thousands in lost commissions.',
      icon: PhoneOff,
    },
    {
      id: '02',
      title: 'Slow Response',
      stat: '80% Lead Decay',
      desc: 'Waiting more than 5 minutes to respond to an online lead decreases your chances of qualifying them by 8x.',
      icon: Clock,
    },
    {
      id: '03',
      title: 'Lost Leads',
      stat: '30% Leaked',
      desc: 'Inquiries from Zillow, Realtor.com, and social ads fall through the cracks of busy agent inbox folders.',
      icon: UserMinus,
    },
    {
      id: '04',
      title: 'No Follow-up',
      stat: '1.2 Avg. Touchpoints',
      desc: 'Realtors rarely follow up more than once, yet 80% of successful viewings require 5+ structured touchpoints.',
      icon: RefreshCcw,
    },
    {
      id: '05',
      title: 'Poor Qualification',
      stat: '40% Wasted Time',
      desc: 'Agents spend hours conducting tours for buyers who are not pre-approved or do not have a realistic budget.',
      icon: UserCheck,
    },
    {
      id: '06',
      title: 'Expensive Staff',
      stat: '$4k+/mo Overhead',
      desc: 'Hiring full-time front-desk receptionists or cold-call setters is highly expensive, requires training, and they do not work 24/7.',
      icon: DollarSign,
    },
  ];

  return (
    <section id="problems" className="py-24 bg-white select-none relative">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-zinc-400 uppercase">
            THE REAL ESTATE BOTTLENECK
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
            Traditional lead management is leaking commissions.
          </h2>
          <p className="text-zinc-550 text-base md:text-lg max-w-xl">
            Real estate runs on speed and consistency. Yet, the human limits of busy agents make it impossible to respond to every opportunity.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => {
            const Icon = prob.icon;
            return (
              <motion.div
                key={prob.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass group rounded-[24px] p-8 flex flex-col justify-between hover:border-black/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Glow accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-lime-accent/5 rounded-full blur-2xl group-hover:bg-lime-accent/15 transition-all duration-500" />
                
                <div>
                  {/* Top Row: Icon and ID */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-zinc-50 border border-zinc-150 flex items-center justify-center text-black transition-colors group-hover:bg-lime-accent duration-300">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-305 tracking-wider">
                      {prob.id}
                    </span>
                  </div>

                  {/* Title & Stat */}
                  <div className="space-y-1.5 mb-3">
                    <h3 className="text-lg font-bold text-black group-hover:text-black">
                      {prob.title}
                    </h3>
                    <div className="inline-flex items-center text-xs font-semibold text-red-600 bg-red-50 border border-red-100 rounded-full px-2.5 py-0.5 font-mono">
                      {prob.stat}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-zinc-550 leading-relaxed font-normal">
                    {prob.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

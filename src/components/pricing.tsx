'use client';

import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PricingProps {
  onBookDemo: () => void;
}

export function Pricing({ onBookDemo }: PricingProps) {
  const tiers = [
    {
      name: 'Basic',
      desc: 'Ideal for independent real estate agents getting started with automation.',
      price: '$179',
      billing: 'per month',
      ctaText: 'Book Demo',
      features: [
        '250 AI Voice Minutes',
        'AI Call Answering',
        'Lead Qualification',
        'Appointment Booking',
        'CRM Integration',
        'Email Support',
      ],
      popular: false,
    },
    {
      name: 'Starter',
      desc: 'Perfect for active brokerages looking to capture every incoming opportunity.',
      price: '$299',
      billing: 'per month',
      ctaText: 'Book Demo',
      features: [
        '500 AI Voice Minutes',
        'Everything in Basic',
        'WhatsApp Follow-ups',
        'Calendar Integration',
        'Analytics Dashboard',
        'Priority Support',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      desc: 'Designed for large property developers and high-volume real estate networks.',
      price: '1000+ Minutes',
      billing: 'Talk to an Expert',
      ctaText: 'Talk to an Expert',
      features: [
        'Custom AI Workflows',
        'Unlimited Integrations',
        'Dedicated Account Manager',
        'White-label Options',
        'Custom Knowledge Base',
        'SLA Support',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white select-none relative">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-zinc-400 uppercase">
            FLEXIBLE PACKAGES
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
            Plans built for any scale of operations.
          </h2>
          <p className="text-zinc-550 text-base md:text-lg max-w-xl">
            Choose a plan that fits your current volume. Scale seamlessly as your listings and lead pipeline grow.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                tier.popular
                  ? 'bg-zinc-950 text-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-none'
                  : 'bg-white border border-zinc-200 hover:border-black/20 text-black shadow-sm'
              }`}
            >
              {/* Popular glow and badge */}
              {tier.popular && (
                <>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-lime-accent/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute top-6 right-6 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-lime-accent text-black font-mono text-[9px] font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </div>
                </>
              )}

              {/* Package Header */}
              <div className="space-y-4">
                <h3 className="text-xl font-extrabold tracking-tight">{tier.name}</h3>
                <p className={`text-xs ${tier.popular ? 'text-zinc-400' : 'text-zinc-500'} leading-relaxed`}>
                  {tier.desc}
                </p>
                <div className="py-2">
                  <span className="text-3xl font-extrabold tracking-tight">{tier.price}</span>
                  <span className={`text-[11px] block mt-1 ${tier.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {tier.billing}
                  </span>
                </div>
              </div>

              {/* Package Features */}
              <ul className="space-y-3.5 my-8 flex-1">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-xs">
                    <div className={`h-4.5 w-4.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      tier.popular ? 'bg-lime-accent/10 text-lime-accent' : 'bg-zinc-50 text-black border border-zinc-150'
                    }`}>
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                    <span className={tier.popular ? 'text-zinc-300' : 'text-zinc-650'}>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Package Button */}
              <button
                onClick={onBookDemo}
                className={`w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 ${
                  tier.popular
                    ? 'bg-lime-accent text-black border border-black/10 shadow-lg'
                    : 'bg-black text-white hover:bg-zinc-900 shadow-md'
                }`}
              >
                {tier.ctaText}
                <ArrowRight className="h-4 w-4" />
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function FAQ() {
  const faqs = [
    {
      q: "What is State AI?",
      a: "State AI is a next-generation conversational voice agent designed specifically for real estate agencies and brokerages. It answers inbound phone calls, qualifies leads, schedules property viewings, triggers text messages, and updates your CRM automatically 24/7/365."
    },
    {
      q: "How natural does the AI voice sound?",
      a: "Our voice agents use state-of-the-art synthetic voice models with ultra-low latencies (under 0.4s response times), natural breathing sounds, realistic speech cadences, and adaptive emotional range. Most callers cannot distinguish the agent from a professional human receptionist."
    },
    {
      q: "Can the AI answer specific questions about my property listings?",
      a: "Yes. You can upload listing sheets, photos, local disclosure files, or sync the agent directly to your active MLS listings database. The AI can explain listing prices, square footage, home amenities, HOA details, and showing requirements."
    },
    {
      q: "Which CRMs do you integrate with?",
      a: "We offer native, two-way integrations with HubSpot, Salesforce, and Zoho CRM. Additionally, you can connect State AI to over 5,000+ custom applications using our pre-built integrations for Zapier and Make.com."
    },
    {
      q: "How does the calendar viewing scheduling work?",
      a: "The voice agent connects securely to your Google Calendar or scheduling platforms. During the call, the AI checks real-time showing slots, books the client, and sends instant email calendar invites and SMS/WhatsApp confirmation details."
    },
    {
      q: "Can the agent speak languages other than English?",
      a: "Yes. State AI auto-detects caller languages and can speak fluently in over 30+ major languages (including Spanish, French, German, Mandarin, Cantonese, and Arabic) with local dialects and accents."
    },
    {
      q: "What happens if a call is too complex or the caller wants a human?",
      a: "The agent is equipped with a Live Transfer protocol. If a caller requests a human, asks a question outside of its knowledge base, or is scored as an extremely high-intent prospect, the AI can instantly patch the call to a human agent’s mobile phone."
    },
    {
      q: "How long does it take to set up?",
      a: "A standard voice agent can be configured and live in under 2 hours. Bespoke enterprise agents requiring custom database syncs, custom voice cloning, and advanced workflow logic take about 3 to 5 business days to deploy."
    },
    {
      q: "Are calls recorded and transcribed?",
      a: "Yes. Every single conversation is recorded, transcribed, and summarized by our AI. You can access recordings in your dashboard or read the conversation summary in your synced CRM contact records."
    },
    {
      q: "How does billing work?",
      a: "We offer custom packages tailored to your brokerage size and call volume. Billing is calculated based on monthly call minutes and the number of active custom voice agents you require. Contact us for a custom quote."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-zinc-50 select-none relative border-y border-zinc-150">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-zinc-400 uppercase">
            COMMON QUESTIONS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-550 text-sm md:text-base max-w-xl">
            Everything you need to know about our real estate AI voice assistant. Can&apos;t find your question? Book a demo and talk to our team.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-zinc-200 rounded-[20px] overflow-hidden transition-all duration-300 shadow-sm"
              >
                {/* Question trigger button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  id={`faq-button-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${index}`}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-zinc-50/50 transition-colors focus-visible:outline-none"
                >
                  <span className="text-sm font-bold text-black">{faq.q}</span>
                  <div className="h-7 w-7 rounded-full bg-zinc-50 border border-zinc-150 flex items-center justify-center text-black shrink-0 ml-4">
                    {isOpen ? <Minus className="h-4 w-4 stroke-[2.5]" /> : <Plus className="h-4 w-4 stroke-[2.5]" />}
                  </div>
                </button>

                {/* Collapsible Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs text-zinc-550 leading-relaxed font-normal border-t border-zinc-100/50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

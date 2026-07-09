'use client';

import React from 'react';
import { 
  Database, Calendar, Mail, MessageCircle, Phone, 
  Cpu, Zap, Shield, Globe, Share2, Layers 
} from 'lucide-react';
import { motion } from 'framer-motion';

export function Integrations() {
  const integrations = [
    { name: 'HubSpot', desc: 'Sync customer details, logs, and transcripts automatically.', icon: Database, category: 'CRM' },
    { name: 'Salesforce', desc: 'Map custom lead fields and trigger pipeline opportunities.', icon: Shield, category: 'CRM' },
    { name: 'Zoho CRM', desc: 'Settle contact sheets and automate sales desk tasks.', icon: Layers, category: 'CRM' },
    { name: 'Google Calendar', desc: 'Manage slots, book appointments, and send invites.', icon: Calendar, category: 'Productivity' },
    { name: 'Gmail', desc: 'Email summaries, calendar links, and listing brochures.', icon: Mail, category: 'Productivity' },
    { name: 'WhatsApp', desc: 'Send property disclosures, PDFs, and follow-up texts.', icon: MessageCircle, category: 'Messaging' },
    { name: 'Twilio', desc: 'Carrier-grade inbound telephony and phone number hosting.', icon: Phone, category: 'Telephony' },
    { name: 'Retell AI', desc: 'Ultra-low latency real-time voice speech pipelines.', icon: Cpu, category: 'AI Voice' },
    { name: 'ElevenLabs', desc: 'Hyper-realistic voice synthesis and custom voice cloning.', icon: Globe, category: 'AI Voice' },
    { name: 'Vapi', desc: 'Reliable voice interface WebRTC and SIP call orchestrator.', icon: Cpu, category: 'AI Voice' },
    { name: 'Zapier', desc: 'Trigger automation pipelines across 5,000+ business apps.', icon: Zap, category: 'Automation' },
    { name: 'Make', desc: 'Design complex, branching data routing scenarios.', icon: Share2, category: 'Automation' },
  ];

  return (
    <section id="integrations" className="py-24 bg-white select-none relative">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-zinc-400 uppercase">
            SYSTEM CONNECTIONS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
            Fits right into your existing tech stack.
          </h2>
          <p className="text-zinc-550 text-base md:text-lg max-w-xl">
            You don&apos;t need to change your tools. State AI connects to your CRMs, calendar apps, calling pipes, and messaging engines natively.
          </p>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrations.map((int, idx) => {
            const Icon = int.icon;
            return (
              <motion.div
                key={int.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="bg-white border border-zinc-200 hover:border-black/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.02)] rounded-[20px] p-6 flex flex-col justify-between min-h-[160px] group transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-10 w-10 rounded-xl bg-zinc-50 border border-zinc-150 flex items-center justify-center text-black group-hover:bg-lime-accent group-hover:border-black/5 transition-all duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[9px] font-bold text-zinc-400 bg-zinc-50 border border-zinc-100 rounded-full px-2.5 py-0.5">
                      {int.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-black mb-1.5">
                    {int.name}
                  </h3>
                  <p className="text-[11px] text-zinc-500 leading-relaxed font-normal">
                    {int.desc}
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

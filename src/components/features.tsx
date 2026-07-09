'use client';

import React from 'react';
import { 
  Zap, Volume2, UserCheck, Key, Search, Calendar, 
  CheckSquare, RefreshCw, MessageCircle, MessageSquare, 
  Mail, PhoneForwarded, Globe, Mic, BarChart3, Star 
} from 'lucide-react';
import { motion } from 'framer-motion';

export function Features() {
  const features = [
    {
      title: 'Instant Call Answering',
      desc: 'Answers 100% of inbound calls on the very first ring. Zero wait times, zero voicemails.',
      icon: Zap,
    },
    {
      title: 'Human-like AI Voice',
      desc: 'Ultra-low latency voices with natural breathing, custom pauses, and native emotional intelligence.',
      icon: Volume2,
    },
    {
      title: 'Buyer Qualification',
      desc: 'Qualifies pre-approval status, purchase budget, timeline, and exact property requirements.',
      icon: UserCheck,
    },
    {
      title: 'Seller Qualification',
      desc: 'Captures property address, home condition, listing motivation, and price expectations.',
      icon: Key,
    },
    {
      title: 'Property Recommendations',
      desc: 'Analyzes active listings database in real-time to suggest matching homes to callers.',
      icon: Search,
    },
    {
      title: 'Viewing Booking',
      desc: 'Coordinates and schedules property tour slots directly during the conversation.',
      icon: Calendar,
    },
    {
      title: 'Google Calendar Sync',
      desc: 'Blocks out verified slots and invites both the agent and caller with location links.',
      icon: CheckSquare,
    },
    {
      title: 'CRM Integration',
      desc: 'Pushes full summaries, transcripts, and lead details into HubSpot, Salesforce, or Zoho.',
      icon: RefreshCw,
    },
    {
      title: 'WhatsApp Follow-up',
      desc: 'Sends property brochures, PDF disclosures, and agent business cards right after a call.',
      icon: MessageCircle,
    },
    {
      title: 'SMS Automation',
      desc: 'Dispatches instant booking confirmations and automated SMS reminders prior to tours.',
      icon: MessageSquare,
    },
    {
      title: 'Email Follow-up',
      desc: 'Mails comprehensive summaries, meeting invites, and next-steps sheets automatically.',
      icon: Mail,
    },
    {
      title: 'Live Transfer',
      desc: 'Recognizes hot inquiries and transfers the live call to a human agent’s mobile instantly.',
      icon: PhoneForwarded,
    },
    {
      title: 'Multilingual Support',
      desc: 'Auto-detects and speaks in over 30+ languages, adjusting accents and vocabulary natively.',
      icon: Globe,
    },
    {
      title: 'Call Recording & Logs',
      desc: 'Saves full audio calls and text transcriptions for quality control and legal reference.',
      icon: Mic,
    },
    {
      title: 'Analytics Dashboard',
      desc: 'Tracks call volumes, conversion rates, and meetings booked across your marketing campaigns.',
      icon: BarChart3,
    },
    {
      title: 'Lead Scoring AI',
      desc: 'Scores lead urgency from Cold to Hot based on semantic sentiment and qualifying details.',
      icon: Star,
    },
  ];

  return (
    <section id="features" className="py-24 bg-zinc-50 select-none relative border-y border-zinc-150">
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-zinc-400 uppercase">
            AGENT CAPABILITIES
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
            Every tool you need to automate your lead capture.
          </h2>
          <p className="text-zinc-550 text-base md:text-lg max-w-xl">
            A real estate voice assistant built for high-volume brokerages. Fully customized to represent your brand, listings, and workflows.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="bg-white border border-zinc-200 hover:border-black/20 hover:shadow-[0_10px_30px_rgba(0,0,0,0.02)] rounded-[20px] p-6 flex flex-col items-start gap-4 transition-all duration-300 group"
              >
                <div className="h-10 w-10 rounded-xl bg-zinc-50 border border-zinc-150 flex items-center justify-center text-black group-hover:bg-lime-accent group-hover:border-black/5 transition-all duration-355">
                  <Icon className="h-5 w-5" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-black group-hover:text-black">
                    {feat.title}
                  </h3>
                  <p className="text-[11px] text-zinc-500 leading-relaxed font-normal">
                    {feat.desc}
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

'use client';

import React, { useState, useRef } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { BookingModal } from '@/components/booking-modal';
import { 
  Phone, ArrowRight, Volume2, MessageSquare, CheckSquare, 
  Calendar, Mail, Database, Sparkles, Users, 
  Check, ArrowRightLeft, Smartphone, BarChart3, Bell, ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

// Sound wave bar count
const WAVE_BARS = Array.from({ length: 15 }, (_, i) => i);

export default function GuidePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position to animate the central timeline connection line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const pathHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#0A0A0A] font-sans antialiased overflow-x-hidden">
      
      {/* Navigation */}
      <Navbar onBookDemo={handleOpenBooking} />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-white border-b border-zinc-150 overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-lime-accent/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-[10px] font-bold font-mono text-zinc-500 uppercase tracking-widest"
          >
            <Sparkles className="h-3.5 w-3.5 text-black" />
            OPERATIONAL DEEP-DIVE
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-black leading-[1.1]"
          >
            How State AI Voice Agent <br />
            <span className="relative inline-block mt-2">
              Works Behind the Scenes
              <span className="absolute left-0 bottom-1.5 w-full h-[6px] bg-lime-accent -z-10 rounded-full" />
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-500 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            From the moment a customer calls until every detail is automatically saved inside your CRM—see the complete automation flow in one place.
          </motion.p>
        </div>
      </section>

      {/* Main Timeline Journey Section */}
      <section ref={containerRef} className="py-24 bg-white relative">
        <div className="max-w-5xl mx-auto px-6 relative">
          
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-[2px] bg-zinc-100 -translate-x-1/2 -z-10 hidden sm:block">
            {/* Animated Progress Overlay */}
            <motion.div 
              style={{ height: pathHeight }}
              className="absolute top-0 left-0 w-full bg-lime-accent shadow-[0_0_10px_#C6FF3D]"
            />
          </div>

          {/* STEP 1: Customer Calls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 md:text-right space-y-4 pr-0 md:pr-12 order-2 md:order-1">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 01
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">Customer Calls</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md md:ml-auto">
                The customer calls from Google Ads, Facebook Ads, Instagram, Zillow, your website, referrals, or any marketing channel.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <Phone className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-zinc-50 border border-zinc-200 rounded-3xl p-6 flex items-center justify-center gap-6 shadow-sm min-h-[160px]"
              >
                <div className="flex flex-col items-center p-3 rounded-2xl bg-white border border-zinc-200 shadow-sm w-20">
                  <Users className="h-6 w-6 text-zinc-500" />
                  <span className="text-[9px] font-bold font-mono mt-1 text-zinc-400">Caller</span>
                </div>
                <ArrowRight className="h-5 w-5 text-zinc-400 animate-pulse" />
                <div className="flex flex-col items-center p-3 rounded-2xl bg-white border border-zinc-200 shadow-sm w-20 relative">
                  <Smartphone className="h-6 w-6 text-black" />
                  <span className="text-[9px] font-bold font-mono mt-1 text-black">Phone</span>
                  <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-lime-accent text-black font-mono text-[8px] font-bold flex items-center justify-center animate-bounce">!</span>
                </div>
                <ArrowRight className="h-5 w-5 text-zinc-400 animate-pulse" />
                <div className="flex flex-col items-center p-3 rounded-2xl bg-zinc-950 text-white w-20">
                  <Sparkles className="h-6 w-6 text-lime-accent" />
                  <span className="text-[9px] font-bold font-mono mt-1 text-lime-accent">State AI</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 2: AI Answers Instantly */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2 md:text-left space-y-4">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 02
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">AI Answers Instantly</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md">
                The AI agent answers within seconds, 24/7, without missed calls or voicemail.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <Volume2 className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pr-0 md:pr-12 order-2 md:order-1">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-zinc-950 text-white rounded-3xl p-6 space-y-4 shadow-sm min-h-[160px] relative overflow-hidden"
              >
                {/* Audio Sound Wave Animation */}
                <div className="flex justify-center items-center gap-1.5 h-6">
                  {WAVE_BARS.map((i) => (
                    <span 
                      key={i} 
                      style={{
                        animationDelay: `${i * 0.08}s`,
                        animationDuration: '1.2s'
                      }}
                      className="w-1 rounded-full bg-lime-accent animate-pulse"
                      // Set custom heights via tailwind dynamic height or simple height in style
                    />
                  ))}
                </div>
                
                {/* Simulated Conversation bubbles */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-2.5">
                    <div className="h-6 w-6 rounded-full bg-zinc-800 text-[10px] font-bold font-mono flex items-center justify-center text-zinc-400 shrink-0">C</div>
                    <div className="p-2.5 rounded-2xl rounded-tl-none bg-zinc-900 border border-zinc-850 text-[11px] max-w-[80%] leading-relaxed text-zinc-300">
                      Hi, is the Oak Street townhouse still open for viewings?
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 justify-end">
                    <div className="p-2.5 rounded-2xl rounded-tr-none bg-lime-accent text-black text-[11px] max-w-[80%] leading-relaxed font-semibold">
                      Yes it is! I can schedule a viewing for you right now.
                    </div>
                    <div className="h-6 w-6 rounded-full bg-lime-accent text-[10px] font-bold font-mono flex items-center justify-center text-black shrink-0">AI</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 3: AI Understands the Conversation */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 md:text-right space-y-4 pr-0 md:pr-12 order-2 md:order-1">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 03
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">AI Understands the Conversation</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md md:ml-auto">
                Voice transforms into text immediately, allowing the AI to process key entities, details, and intents in real-time.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <MessageSquare className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-150">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-lime-accent animate-ping" />
                    <span className="text-[10px] font-bold font-mono uppercase text-zinc-400">Audio Transcription</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-500">Latency: 0.28s</span>
                </div>
                
                {/* Extracted Data tags grid */}
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  {[
                    { label: 'Customer Name', val: 'Sarah Jenkins' },
                    { label: 'Phone Number', val: '+1 (555) 019-2834' },
                    { label: 'Email Address', val: 'sarah@example.com' },
                    { label: 'Property Interest', val: '142 Oak Street' },
                    { label: 'Budget Cap', val: '$800,000' },
                    { label: 'Location Preference', val: 'Oak Street Area' },
                    { label: 'Timeline Goal', val: 'Immediate (1-3 mos)' },
                    { label: 'Loan Status', val: 'Pre-Approved' },
                    { label: 'Key Questions', val: 'Disclosures' },
                    { label: 'Intent Score', val: 'Extremely High' }
                  ].map((item) => (
                    <div key={item.label} className="p-2 rounded-xl bg-zinc-50 border border-zinc-200 flex flex-col">
                      <span className="text-[8px] font-mono uppercase text-zinc-400">{item.label}</span>
                      <span className="font-extrabold text-black mt-0.5">{item.val}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 4: AI Qualifies the Lead */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2 md:text-left space-y-4">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 04
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">AI Qualifies the Lead</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md">
                Verifies essential criteria automatically and calculates an instant Lead Score for prioritizing agents.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <CheckSquare className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pr-0 md:pr-12 order-2 md:order-1">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm space-y-5"
              >
                {/* Checklist animation block */}
                <div className="space-y-2.5">
                  {[
                    'Budget Verified',
                    'Timeline Alignment',
                    'Buying Intent Checked',
                    'Financing Status Confirmed',
                    'Property Type Selected'
                  ].map((checkText) => (
                    <div key={checkText} className="flex items-center gap-3">
                      <div className="h-4.5 w-4.5 rounded-full bg-lime-accent/15 text-black border border-lime-accent flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                      <span className="text-xs font-bold text-black">{checkText}</span>
                    </div>
                  ))}
                </div>
                
                {/* Lead Score badges */}
                <div className="pt-4 border-t border-zinc-150 flex items-center justify-between">
                  <span className="text-[10px] font-bold font-mono text-zinc-400 uppercase">Lead Qualification Score</span>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-lime-accent text-black border border-lime-accent/20 shadow-md">
                      Hot
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-zinc-50 border border-zinc-200 text-zinc-350">
                      Warm
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase bg-zinc-50 border border-zinc-200 text-zinc-350">
                      Cold
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 5: AI Books Appointment */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 md:text-right space-y-4 pr-0 md:pr-12 order-2 md:order-1">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 05
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">AI Books Appointment</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md md:ml-auto">
                Syncs with your Google Calendar to lock in available slots and instantly emails calendar invites to both parties.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <Calendar className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-zinc-50 border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-4 min-h-[160px]"
              >
                {/* Horizontal flow line layout */}
                <div className="flex items-center justify-between relative px-2">
                  <div className="absolute top-[18px] left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-zinc-250 -z-10" />
                  
                  {[
                    { label: 'Calendar', icon: Calendar, active: true },
                    { label: 'Slots Available', icon: Sparkles, active: true },
                    { label: 'Booked', icon: Check, active: true },
                    { label: 'Confirmed', icon: Mail, active: true }
                  ].map((node, i) => {
                    const NodeIcon = node.icon;
                    return (
                      <div key={i} className="flex flex-col items-center gap-1.5 z-10">
                        <div className={`h-9.5 w-9.5 rounded-full border flex items-center justify-center transition-all ${
                          node.active 
                            ? 'bg-black text-white border-black' 
                            : 'bg-white text-zinc-300 border-zinc-200'
                        }`}>
                          <NodeIcon className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-[8px] font-bold font-mono uppercase text-zinc-400">{node.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 rounded-2xl bg-white border border-zinc-200 flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded bg-lime-accent/10 border border-lime-accent/30 flex items-center justify-center text-black">G</div>
                    <div>
                      <span className="font-extrabold block text-black">Google Calendar Sync</span>
                      <span className="text-[8px] text-zinc-500">Auto-created Meet invite link</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[9px] font-bold border border-emerald-150">ACTIVE</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 6: Automatic Follow-Up */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2 md:text-left space-y-4">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 06
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">Automatic Follow-Up</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md">
                Dispatches messages immediately across WhatsApp, SMS, and Email containing custom links and guides.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <Mail className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pr-0 md:pr-12 order-2 md:order-1">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm space-y-4"
              >
                {/* Icons channel line */}
                <div className="flex gap-3 justify-center pb-2 border-b border-zinc-150">
                  {['WhatsApp', 'SMS', 'Email'].map((channel) => (
                    <span 
                      key={channel}
                      className="px-3.5 py-1 rounded-full bg-zinc-50 border border-zinc-200 font-mono text-[9px] font-bold text-black"
                    >
                      {channel}
                    </span>
                  ))}
                </div>

                {/* Simulated notifications messages list */}
                <div className="space-y-2.5 text-[10px]">
                  {[
                    { title: 'Appointment Confirmation', desc: 'Reserved: Sat, Jul 11 at 11:00 AM' },
                    { title: 'Reminder Dispatched', desc: 'Sent automatically 24 hrs prior to meeting' },
                    { title: 'Location Map Pin', desc: 'Synced: 142 Oak Street, Westside' },
                    { title: 'Reschedule Link', desc: 'Secure self-service link included' },
                    { title: 'Thank You Message', desc: 'WhatsApp greeting with files attached' }
                  ].map((notif, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 border border-zinc-200">
                      <div>
                        <span className="font-extrabold text-black block">{notif.title}</span>
                        <span className="text-[8px] text-zinc-500 font-mono mt-0.5 block">{notif.desc}</span>
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-accent animate-pulse" />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 7: CRM Updates Automatically */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-12 space-y-6 text-center mb-10">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 07 (Central Core)
              </span>
              <h3 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight max-w-xl mx-auto">
                CRM Updates Automatically
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-lg mx-auto">
                Every conversation becomes organized data. No manual typing. No copy-pasting. No missed information. Every conversation is automatically structured and stored inside your CRM.
              </p>
            </div>

            <div className="md:col-span-12">
              <motion.div 
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.6 }}
                className="bg-zinc-950 text-white rounded-[32px] p-6 md:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.15)] relative overflow-hidden"
              >
                {/* Glow blurs */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-lime-accent/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-lime-accent/5 rounded-full blur-3xl pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Database Visual Graphic */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl relative min-h-[220px]">
                    <Database className="h-16 w-16 text-lime-accent animate-pulse mb-4" />
                    <span className="text-[11px] font-mono text-zinc-400 tracking-widest uppercase">STATE CLOUD DATABASE</span>
                    
                    {/* Floating flow particles simulating stream */}
                    <div className="absolute top-4 left-6 h-1.5 w-1.5 rounded-full bg-lime-accent/40 animate-bounce" />
                    <div className="absolute bottom-6 right-8 h-2 w-2 rounded-full bg-lime-accent/30 animate-ping" />
                    <div className="absolute top-1/2 left-[80%] h-1 w-1 rounded-full bg-lime-accent/50 animate-pulse" />
                    
                    <div className="mt-4 flex items-center gap-1.5 text-[9px] font-mono text-zinc-550 border border-zinc-800 rounded-full px-3 py-1">
                      <ArrowRightLeft className="h-3 w-3 text-lime-accent" />
                      <span>STREAMING SYNC ONLINE</span>
                    </div>
                  </div>

                  {/* Right Column: Database Fields List */}
                  <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { field: 'Customer Name', val: 'Sarah Jenkins', active: true },
                      { field: 'Phone Number', val: '+1 (555) 019-2834', active: true },
                      { field: 'Email Address', val: 'sarah@example.com', active: true },
                      { field: 'Budget Value', val: '$745,000', active: true },
                      { field: 'Timeline Preference', val: 'Within 30 Days', active: true },
                      { field: 'Target Area', val: 'Oak Street neighborhood', active: true },
                      { field: 'Lead Classification', val: 'HOT PROSPECT', active: true },
                      { field: 'Call Recording', val: 'sarah_jenkins_1084.mp3', active: true },
                      { field: 'Call Transcript', val: '9 exchanges synced', active: true },
                      { field: 'AI Summary Report', val: 'Pre-approved buyer looking...', active: true },
                      { field: 'Action Notes', val: 'Booked Sat tour 11 AM', active: true },
                      { field: 'Follow-up Date', val: 'Mon, Jul 13 at 9:00 AM', active: true },
                      { field: 'Assigned Agent', val: 'David Miller (Senior)', active: true },
                      { field: 'Lead Status', val: 'Tour Scheduled', active: true }
                    ].map((row, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.04 }}
                        className="p-3 bg-zinc-900 border border-zinc-850 rounded-xl space-y-1 relative"
                      >
                        <span className="text-[8px] font-mono text-zinc-500 uppercase block">{row.field}</span>
                        <span className="text-[10px] font-bold text-white block mt-0.5 truncate">{row.val}</span>
                        <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-lime-accent" />
                      </motion.div>
                    ))}
                  </div>

                </div>

              </motion.div>
            </div>
          </div>

          {/* STEP 8: Sales Team Gets Everything Instantly */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2 md:text-left space-y-4">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 08
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">Sales Team Gets Everything Instantly</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md">
                The salesperson receives everything needed before contacting the lead, with actions assigned automatically.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <Bell className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pr-0 md:pr-12 order-2 md:order-1">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-zinc-50 border border-zinc-200 rounded-3xl p-6 shadow-sm space-y-4"
              >
                {/* Horizontal flow */}
                <div className="flex justify-between items-center bg-white border border-zinc-200 p-2.5 rounded-2xl text-[9px] font-mono font-bold text-zinc-400 uppercase">
                  <span>CRM Database</span>
                  <ArrowRight className="h-3.5 w-3.5 text-lime-accent" />
                  <span className="text-black">Notification</span>
                  <ArrowRight className="h-3.5 w-3.5 text-lime-accent" />
                  <span>Salesperson</span>
                </div>

                {/* Team checkouts list */}
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  {[
                    { label: 'Follow-up Task', desc: 'Created Automatically' },
                    { label: 'Team Calendar', desc: 'Booked & Updated' },
                    { label: 'Qualified Lead', desc: 'Assigned to Agent' },
                    { label: 'Call Recording', desc: 'Audio Attached' },
                    { label: 'Full Transcript', desc: 'Available in CRM' },
                    { label: 'AI Summarization', desc: 'Ready for Review' }
                  ].map((task) => (
                    <div key={task.label} className="p-2.5 bg-white border border-zinc-200 rounded-xl">
                      <span className="font-extrabold text-black block">{task.label}</span>
                      <span className="text-[8px] text-zinc-500 block mt-0.5">{task.desc}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* STEP 9: Analytics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-24 relative">
            <div className="md:col-span-6 md:text-right space-y-4 pr-0 md:pr-12 order-2 md:order-1">
              <span className="inline-block font-mono text-[10px] font-bold text-lime-accent bg-zinc-950 px-3 py-1 rounded-full uppercase tracking-wider">
                Step 09
              </span>
              <h3 className="text-2xl font-extrabold text-black tracking-tight">Analytics Dashboard</h3>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-md md:ml-auto">
                Tracks conversion performance, missed calls saved, and revenue metrics automatically in the control center.
              </p>
            </div>
            
            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
              <div className="h-10 w-10 rounded-full bg-black border-4 border-white flex items-center justify-center text-lime-accent shadow-md">
                <BarChart3 className="h-4 w-4" />
              </div>
            </div>

            <div className="md:col-span-6 pl-0 md:pl-12 order-1 md:order-2">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-zinc-950 text-white rounded-3xl p-6 shadow-sm space-y-4"
              >
                {/* Mini analytics panel */}
                <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                  {[
                    { label: 'Calls Answered', val: '1,489', color: 'lime' },
                    { label: 'Tours Scheduled', val: '194', color: 'lime' },
                    { label: 'Missed Calls Saved', val: '284', color: 'lime' },
                    { label: 'Lead Sources', val: '6 channels', color: 'zinc' },
                    { label: 'Avg Response Time', val: '0.42 seconds', color: 'lime' },
                    { label: 'Average Conversion', val: '62.1%', color: 'lime' },
                    { label: 'Revenue Saved', val: '$124,500', color: 'lime' }
                  ].map((stat, idx) => (
                    <div key={idx} className="p-3 bg-zinc-900 border border-zinc-850 rounded-xl">
                      <span className="text-[8px] text-zinc-500 uppercase block">{stat.label}</span>
                      <span className="text-sm font-extrabold text-white mt-1 block">{stat.val}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* FINAL AUTOMATION OVERVIEW */}
          <div className="pt-24 border-t border-zinc-150 relative">
            <div className="text-center space-y-6 max-w-2xl mx-auto">
              <span className="inline-block font-mono text-[10px] font-bold text-black bg-lime-accent px-3 py-1 rounded-full uppercase tracking-wider">
                Overview Map
              </span>
              <h3 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight">
                Final Automation Flow
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                A birds-eye view of how every single phone call transitions seamlessly from inbound lead into closed sales.
              </p>
            </div>

            {/* Glowing Flowchart Infographic */}
            <div className="mt-16 bg-zinc-950 text-white rounded-[32px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative overflow-hidden">
              <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative z-10 text-center font-mono">
                {[
                  { label: 'Customer Calls', step: '01' },
                  { label: 'AI Answers', step: '02' },
                  { label: 'Conversation', step: '03' },
                  { label: 'AI Understands', step: '04' },
                  { label: 'Lead Qualified', step: '05' },
                  { label: 'Appointment Booked', step: '06' },
                  { label: 'Follow-up Sent', step: '07' },
                  { label: 'CRM Updated', step: '08' },
                  { label: 'Sales Notified', step: '09' },
                  { label: 'Deal Closed', step: '10' }
                ].map((node, i) => (
                  <motion.div 
                    key={node.step}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col items-center justify-between min-h-[90px] group hover:border-lime-accent transition-all duration-300"
                  >
                    <span className="text-[9px] text-zinc-500 font-extrabold">{node.step}</span>
                    <span className="text-[10px] font-bold text-white mt-2 leading-tight group-hover:text-lime-accent">{node.label}</span>
                    <div className="mt-2 h-1.5 w-1.5 rounded-full bg-lime-accent shadow-[0_0_8px_#C6FF3D] animate-ping" />
                  </motion.div>
                ))}
              </div>
              
              {/* Decorative connecting gradient paths */}
              <div className="hidden md:block absolute top-[65px] left-8 right-8 h-[2px] bg-gradient-to-r from-lime-accent/20 via-lime-accent to-lime-accent/20 -z-10 opacity-30" />
              <div className="hidden md:block absolute bottom-[65px] left-8 right-8 h-[2px] bg-gradient-to-r from-lime-accent/20 via-lime-accent to-lime-accent/20 -z-10 opacity-30" />
            </div>

            {/* Final CTA Back to Home */}
            <div className="mt-16 flex justify-center">
              <button
                onClick={handleOpenBooking}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black text-white hover:bg-zinc-900 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <span>Book Demo Now</span>
                <ArrowUpRight className="h-5 w-5 text-lime-accent" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Booking Scheduler Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal 
            isOpen={isBookingOpen} 
            onClose={handleCloseBooking} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}

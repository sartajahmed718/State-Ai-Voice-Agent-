'use client';

import React, { useState, useEffect } from 'react';
import { 
  Phone, CheckCircle2, Calendar, TrendingUp, DollarSign, 
  Cpu, RefreshCw, User, MapPin 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Premium high-performance easing counter
function AnimatedCounter({ 
  value, 
  duration = 1500, 
  suffix = '', 
  prefix = '', 
  decimals = 0 
}: { 
  value: number; 
  duration?: number; 
  suffix?: string; 
  prefix?: string; 
  decimals?: number 
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing curve outQuad
      const easedProgress = progress * (2 - progress);
      setCount(easedProgress * value);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
      {suffix}
    </span>
  );
}

interface SimulatedCall {
  id: string;
  caller: string;
  property: string;
  status: 'booked' | 'qualified' | 'transfer' | 'evaluating';
  time: string;
  duration: string;
}

const INITIAL_CALLS: SimulatedCall[] = [
  { id: '1084', caller: 'Sarah Jenkins', property: '142 Oak Street', status: 'booked', time: '2 mins ago', duration: '3m 12s' },
  { id: '1083', caller: 'Michael Chang', property: '920 Marina Blvd', status: 'qualified', time: '12 mins ago', duration: '2m 45s' },
  { id: '1082', caller: 'Robert Brady', property: '48 Pine Hills', status: 'evaluating', time: '28 mins ago', duration: '1m 58s' },
  { id: '1081', caller: 'Emma Watson', property: '12 Ocean Drive', status: 'booked', time: '1 hour ago', duration: '4m 05s' },
];

const NEW_CALL_TEMPLATES = [
  { caller: 'David Miller', property: '77 Lakeview Road', status: 'booked' as const, duration: '2m 10s' },
  { caller: 'Amanda Ross', property: '304 Broadway Apt 4B', status: 'qualified' as const, duration: '3m 48s' },
  { caller: 'James Carter', property: '121 Crestview Drive', status: 'transfer' as const, duration: '1m 20s' },
  { caller: 'Jessica Taylor', property: '890 Whispering Pines', status: 'booked' as const, duration: '4m 15s' },
];

export function DashboardPreview() {
  const [calls, setCalls] = useState<SimulatedCall[]>(INITIAL_CALLS);
  const [activeTab, setActiveTab] = useState<'all' | 'booked'>('all');
  const [ticker, setTicker] = useState(0);

  // Periodically add new calls to simulate a live active agent system
  useEffect(() => {
    const interval = setInterval(() => {
      const template = NEW_CALL_TEMPLATES[Math.floor(Math.random() * NEW_CALL_TEMPLATES.length)];
      const newCall: SimulatedCall = {
        id: (1085 + ticker).toString(),
        caller: template.caller,
        property: template.property,
        status: template.status,
        time: 'Just now',
        duration: template.duration,
      };

      setCalls((prev) => {
        const updated = [newCall, ...prev.map(c => {
          if (c.time === 'Just now') return { ...c, time: '1 min ago' };
          if (c.time.includes('min')) {
            const mins = parseInt(c.time) || 1;
            return { ...c, time: `${mins + 1} mins ago` };
          }
          return c;
        })];
        return updated.slice(0, 6);
      });
      setTicker((t) => t + 1);
    }, 9000);

    return () => clearInterval(interval);
  }, [ticker]);

  const metrics = [
    { name: "Today's Calls", icon: Phone, getElement: () => <AnimatedCounter value={148} duration={1200} />, change: "+12.4%" },
    { name: "Qualified Leads", icon: CheckCircle2, getElement: () => <AnimatedCounter value={92} duration={1200} />, change: "+8.2%" },
    { name: "Meetings Booked", icon: Calendar, getElement: () => <AnimatedCounter value={24} duration={1200} />, change: "+15.3%" },
    { name: "Conversion Rate", icon: TrendingUp, getElement: () => <AnimatedCounter value={62.1} duration={1200} decimals={1} suffix="%" />, change: "+3.1%" },
    { name: "Pipeline Value", icon: DollarSign, getElement: () => <AnimatedCounter value={124500} duration={1450} prefix="$" />, change: "+18.0%" },
    { name: "AI Performance", icon: Cpu, getElement: () => <AnimatedCounter value={99.2} duration={1000} decimals={1} suffix="%" />, change: "Optimized" },
  ];

  const filteredCalls = activeTab === 'all' 
    ? calls 
    : calls.filter(c => c.status === 'booked');

  return (
    <section id="dashboard-preview" className="py-24 bg-zinc-950 text-white select-none relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lime-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-lime-accent uppercase">
            OPERATING COMMAND
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Monitor your voice agent in real-time.
          </h2>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl">
            See transcripts, check qualification rates, track booked viewings, and watch lead scoring happen live on your central command console.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-[28px] p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
          
          {/* Dashboard Header Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex items-center gap-3">
              <div className="h-4.5 w-4.5 rounded-full bg-lime-accent/15 border border-lime-accent/30 flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-lime-accent animate-ping" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-tight">State AI Operating System</h3>
                <p className="text-[10px] text-zinc-500 font-mono">NODE ID: STATE-AI-01 // PRODUCTION SYSTEM</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400 font-medium">Live Feed</span>
              <div className="flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold font-mono uppercase tracking-wider transition-colors focus-visible:ring-1 focus-visible:ring-lime-accent outline-none cursor-pointer ${
                    activeTab === 'all' ? 'bg-zinc-900 text-white' : 'text-zinc-550 hover:text-zinc-300'
                  }`}
                >
                  All Calls
                </button>
                <button
                  onClick={() => setActiveTab('booked')}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold font-mono uppercase tracking-wider transition-colors focus-visible:ring-1 focus-visible:ring-lime-accent outline-none cursor-pointer ${
                    activeTab === 'booked' ? 'bg-zinc-900 text-white' : 'text-zinc-550 hover:text-zinc-300'
                  }`}
                >
                  Booked Tours
                </button>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 py-8 border-b border-zinc-800">
            {metrics.map((met) => {
              const Icon = met.icon;
              return (
                <div key={met.name} className="bg-zinc-950/50 border border-zinc-900 rounded-[18px] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-zinc-500 font-medium">{met.name}</span>
                    <Icon className="h-4 w-4 text-zinc-550" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-lg md:text-xl font-extrabold block">{met.getElement()}</span>
                    <span className={`text-[9px] font-mono font-bold ${
                      met.change.includes('+') ? 'text-lime-accent' : 'text-zinc-500'
                    }`}>
                      {met.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Call Feed & Logs layout */}
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Call Feed */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-center pb-2">
                <h4 className="text-xs font-bold font-mono uppercase text-zinc-400">Activity Log</h4>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500">
                  <RefreshCw className="h-3 w-3 animate-spin text-lime-accent" />
                  <span>Auto-Refreshing</span>
                </div>
              </div>

              {/* Feed Card List */}
              <div className="space-y-3 h-[300px] overflow-y-auto pr-2 no-scrollbar">
                <AnimatePresence mode="popLayout">
                  {filteredCalls.map((c) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="bg-zinc-950/40 border border-zinc-900 rounded-[16px] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold">{c.caller}</span>
                            <span className="text-[9px] font-mono text-zinc-550">#{c.id}</span>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-zinc-500 mt-1">
                            <MapPin className="h-3 w-3 text-zinc-600" />
                            <span>Inquiry on {c.property}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                        <span className="text-[10px] text-zinc-500 font-mono">{c.duration}</span>
                        
                        {c.status === 'booked' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-lime-accent/10 border border-lime-accent/20 text-lime-accent">
                            Booked Tour
                          </span>
                        )}
                        {c.status === 'qualified' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-zinc-800 border border-zinc-700 text-zinc-300">
                            Qualified Lead
                          </span>
                        )}
                        {c.status === 'evaluating' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-yellow-500/10 border border-yellow-500/20 text-yellow-500">
                            Evaluating...
                          </span>
                        )}
                        {c.status === 'transfer' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase bg-blue-500/10 border border-blue-500/20 text-blue-400">
                            Live Transfer
                          </span>
                        )}
                        
                        <span className="text-[9px] text-zinc-550 font-mono sm:w-20 text-right">{c.time}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Agent Status */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-bold font-mono uppercase text-zinc-400">Agent Node Status</h4>
              <div className="bg-zinc-950 border border-zinc-900 rounded-[20px] p-5 space-y-4">
                
                {/* Active node */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <span className="text-xs text-zinc-400">Model Node</span>
                  <span className="text-xs font-bold text-white font-mono">STATE-ALEX-V2</span>
                </div>

                {/* Accuracy */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <span className="text-xs text-zinc-400">Average Latency</span>
                  <span className="text-xs font-bold text-white font-mono">0.42 seconds</span>
                </div>

                {/* Languages */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <span className="text-xs text-zinc-400">Detected Languages</span>
                  <span className="text-xs font-bold text-white font-mono">English, Spanish, French +</span>
                </div>

                {/* Integrations */}
                <div>
                  <span className="text-[10px] text-zinc-500 font-mono block mb-2 uppercase">Sync Status</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['HubSpot', 'Salesforce', 'Vapi', 'WhatsApp', 'Zapier'].map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono text-zinc-400"
                      >
                        {tag}: ONLINE
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

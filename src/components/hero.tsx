'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Calendar, Sparkles, CheckCircle2, Phone, Volume2, Database } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onBookDemo: () => void;
}

interface TranscriptLine {
  speaker: 'agent' | 'caller';
  text: string;
  duration: number; // ms to display
}

const SIMULATED_TRANSCRIPT: TranscriptLine[] = [
  { speaker: 'agent', text: "Hi! Thank you for calling State Realty. I'm Alex, your AI assistant. Are you looking to buy, sell, or rent today?", duration: 3800 },
  { speaker: 'caller', text: "Hi, I'm calling about the 3-bedroom townhouse on Oak Street. Is it still available for a viewing?", duration: 3200 },
  { speaker: 'agent', text: "Yes, 142 Oak Street is available! The listing price is $745,000. Before we schedule a viewing, may I ask if you are already pre-approved for a mortgage?", duration: 4200 },
  { speaker: 'caller', text: "Yes, I am. I have a pre-approval letter from Chase for up to $800,000.", duration: 2800 },
  { speaker: 'agent', text: "Excellent, that makes the process much smoother! I have open viewing slots this Thursday at 2:00 PM or Saturday at 11:00 AM. Which works better for you?", duration: 4500 },
  { speaker: 'caller', text: "Saturday at 11:00 AM works perfectly for me.", duration: 2500 },
  { speaker: 'agent', text: "Perfect! I have reserved Saturday, July 11th at 11:00 AM for your private tour. I'm sending a confirmation link to your phone now, and I've automatically added this to our listing agent's calendar. Would you like me to send you the property disclosure files via WhatsApp?", duration: 5200 },
  { speaker: 'caller', text: "Yes please, that would be great. Thanks Alex!", duration: 2200 },
  { speaker: 'agent', text: "You're very welcome! I've sent the WhatsApp message. Have a wonderful day, and we'll see you on Saturday!", duration: 3500 }
];

export function Hero({ onBookDemo }: HeroProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const isPlayingRef = useRef(isPlaying);
  const [transcriptIndex, setTranscriptIndex] = useState(-1);
  const [displayedTranscript, setDisplayedTranscript] = useState<TranscriptLine[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'completed'>('idle');
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    if (isPlaying) {
      playNextLine(0);
    } else {
      resetPlayer();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [displayedTranscript, isTyping]);

  const speakText = (text: string, isAgent: boolean, onComplete: () => void) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      // Fallback if SpeechSynthesis is unsupported
      const fallbackDuration = Math.max(2000, text.length * 60);
      timerRef.current = setTimeout(onComplete, fallbackDuration);
      return;
    }

    // Cancel current speech prior to speaking new line
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to locate natural male/female voice
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      if (isAgent) {
        const maleVoice = voices.find(v => 
          v.name.toLowerCase().includes('male') || 
          v.name.toLowerCase().includes('david') || 
          v.name.toLowerCase().includes('google us') || 
          v.name.toLowerCase().includes('microsoft david')
        );
        if (maleVoice) utterance.voice = maleVoice;
      } else {
        const femaleVoice = voices.find(v => 
          v.name.toLowerCase().includes('female') || 
          v.name.toLowerCase().includes('zira') || 
          v.name.toLowerCase().includes('google uk') || 
          v.name.toLowerCase().includes('microsoft zira')
        );
        if (femaleVoice) utterance.voice = femaleVoice;
      }
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    let hasCompleted = false;
    const handleComplete = () => {
      if (!hasCompleted) {
        hasCompleted = true;
        onComplete();
      }
    };

    // Safety timeout in case browser events fail to trigger onend
    const safetyTimeout = setTimeout(handleComplete, Math.max(3000, text.length * 100));

    utterance.onend = () => {
      clearTimeout(safetyTimeout);
      handleComplete();
    };

    utterance.onerror = (err) => {
      console.error("SpeechSynthesis error:", err);
      clearTimeout(safetyTimeout);
      handleComplete();
    };

    window.speechSynthesis.speak(utterance);
  };

  const resetPlayer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setTranscriptIndex(-1);
    setDisplayedTranscript([]);
    setIsTyping(false);
    setSyncStatus('idle');
  };

  const playNextLine = (index: number) => {
    if (index >= SIMULATED_TRANSCRIPT.length) {
      setIsTyping(false);
      setIsPlaying(false);
      triggerCRMSync();
      return;
    }

    setTranscriptIndex(index);
    setIsTyping(true);

    // AI/Caller is preparing response (shows generating voice loader)
    timerRef.current = setTimeout(() => {
      if (!isPlayingRef.current) return;
      
      setIsTyping(false);
      const line = SIMULATED_TRANSCRIPT[index];
      setDisplayedTranscript((prev) => [...prev, line]);
      
      // Speak and wait for completion to advance
      speakText(line.text, line.speaker === 'agent', () => {
        if (isPlayingRef.current) {
          timerRef.current = setTimeout(() => {
            playNextLine(index + 1);
          }, 1200);
        }
      });

    }, 1400);
  };

  const triggerCRMSync = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('completed');
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-white overflow-hidden select-none">
      {/* Premium Subtle Ambient Background Grid & Blurs */}
      <div className="absolute inset-0 bg-dots opacity-70 pointer-events-none" />
      <div className="absolute top-0 left-[20%] w-[600px] h-[600px] rounded-full bg-lime-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#000]/2 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Headline and Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left space-y-8"
        >
          
          {/* Tag */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 shadow-sm text-xs font-semibold text-zinc-800">
            <Sparkles className="h-4.5 w-4.5 text-black animate-pulse" />
            <span>Next-Generation Real Estate Voice AI</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0A0A0A] leading-[1.08]">
            Never Miss Another <br className="hidden md:inline" />
            <span className="relative inline-block mt-1">
              Property Lead
              <span className="absolute left-0 bottom-1.5 w-full h-[6px] bg-lime-accent -z-10 rounded-full" />
            </span>
            .
          </motion.h1>

          {/* Subheadline */}
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-zinc-650 font-normal leading-relaxed max-w-xl">
            Your AI answers every call, qualifies buyers & sellers, books property viewings, follows up automatically, and updates your CRM 24/7.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <button
              onClick={onBookDemo}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold bg-black text-white hover:bg-zinc-900 border border-black/10 shadow-lg cursor-pointer transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              Book Demo
              <Calendar className="h-5 w-5 text-lime-accent" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold bg-white hover:bg-zinc-50 text-black border border-zinc-200 shadow-md cursor-pointer transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-5 w-5 fill-black" />
                  <span>Pause Agent</span>
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 fill-black" />
                  <span>Listen to AI Call</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Core Trust Badges */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-150 w-full max-w-lg">
            <div>
              <span className="block text-2xl font-extrabold text-black">100%</span>
              <span className="text-xs text-zinc-500 font-medium">Inbound Calls Answered</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-black">&lt; 2s</span>
              <span className="text-xs text-zinc-500 font-medium">Lead Response Time</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-black">24/7/365</span>
              <span className="text-xs text-zinc-500 font-medium">Always Active Agent</span>
            </div>
          </motion.div>

        </motion.div>

        {/* Right Side: Interactive AI Voice Agent Simulator */}
        <div className="lg:col-span-5 w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full max-w-[420px] bg-white border border-zinc-200 shadow-[0_30px_70px_rgba(0,0,0,0.06)] rounded-[32px] p-6 flex flex-col justify-between overflow-hidden relative"
          >
            {/* Phone Interface Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${isPlaying ? 'bg-lime-accent animate-pulse' : 'bg-zinc-100'}`}>
                  <Phone className="h-4.5 w-4.5 text-black" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-black leading-none">State AI Agent</h3>
                  <span className="text-[10px] font-mono text-zinc-500 mt-1 block">
                    {isPlaying ? 'ACTIVE CALL (SIMULATED)' : 'IDLE / READY TO PLAY'}
                  </span>
                </div>
              </div>
              
              {/* SoundWave visualizer */}
              {isPlaying && (
                <div className="flex items-center gap-[3px] h-5">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <span
                      key={i}
                      className="w-[3px] bg-black rounded-full animate-bounce"
                      style={{
                        height: `${Math.random() * 100}%`,
                        animationDuration: `${0.4 + i * 0.1}s`,
                        animationIterationCount: 'infinite',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Transcript Area */}
            <div className="h-[280px] my-4 overflow-y-auto pr-1 flex flex-col gap-3 scrollbar-thin">
              {displayedTranscript.length === 0 && !isTyping && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <Volume2 className="h-10 w-10 text-zinc-300 stroke-[1.5]" />
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-700">Experience the Voice Agent</h4>
                    <p className="text-[11px] text-zinc-400 max-w-[200px] mt-1">
                      Click the play button to simulate a live inbound property lead call.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
                  >
                    <Play className="h-3 w-3 fill-white" />
                    Start Call
                  </button>
                </div>
              )}

              {/* Displayed transcript bubbles */}
              {displayedTranscript.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex flex-col max-w-[85%] ${line.speaker === 'agent' ? 'self-start items-start' : 'self-end items-end'}`}
                >
                  <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    {line.speaker === 'agent' ? 'AI Agent' : 'Buyer'}
                  </span>
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                      line.speaker === 'agent'
                        ? 'bg-zinc-100 text-zinc-850 rounded-tl-sm'
                        : 'bg-black text-white rounded-tr-sm'
                    }`}
                  >
                    {line.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator bubble */}
              {isTyping && (
                <div className={`flex flex-col max-w-[85%] ${SIMULATED_TRANSCRIPT[transcriptIndex]?.speaker === 'agent' ? 'self-start' : 'self-end'}`}>
                  <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    {SIMULATED_TRANSCRIPT[transcriptIndex]?.speaker === 'agent' ? 'AI Agent' : 'Caller'}
                  </span>
                  <div className="bg-zinc-100 text-zinc-700 rounded-2xl px-4 py-3 text-xs flex gap-2.5 items-center border border-black/[0.03]">
                    <div className="flex gap-1 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-black/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-black/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-black/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-[10px] text-zinc-450 font-mono animate-pulse">Generating Voice...</span>
                  </div>
                </div>
              )}
              <div ref={transcriptEndRef} />
            </div>

            {/* Bottom Actions and Status */}
            <div className="pt-3 border-t border-zinc-100 flex flex-col gap-3">
              {/* Controls */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-2 text-xs font-bold text-black"
                >
                  {isPlaying ? (
                    <span className="flex items-center gap-1.5 text-red-500">
                      <Pause className="h-4.5 w-4.5 fill-red-500 stroke-none" /> Stop Call
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-black">
                      <Play className="h-4.5 w-4.5 fill-black stroke-none" /> Play Simulation
                    </span>
                  )}
                </button>

                <span className="text-[10px] font-mono text-zinc-400">
                  {displayedTranscript.length} / {SIMULATED_TRANSCRIPT.length} Completed
                </span>
              </div>

              {/* Sync Status Animation */}
              <div className="rounded-xl bg-zinc-50 border border-zinc-150 p-2.5 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-zinc-400" />
                  <span className="font-medium text-zinc-600">CRM Sync Pipeline</span>
                </div>
                
                {syncStatus === 'idle' && (
                  <span className="text-[10px] text-zinc-400 font-mono">Waiting for Call</span>
                )}
                {syncStatus === 'syncing' && (
                  <span className="text-[10px] text-zinc-600 font-mono flex items-center gap-1 font-bold">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-ping" />
                    Pushing to HubSpot...
                  </span>
                )}
                {syncStatus === 'completed' && (
                  <span className="text-[10px] text-emerald-600 font-mono font-bold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    HubSpot Sync OK
                  </span>
                )}
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}

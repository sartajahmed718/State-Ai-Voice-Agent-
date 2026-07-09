'use client';

import React from 'react';
import { Activity, Mail, Phone } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-50 border-t border-zinc-150 py-16 select-none font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        
        {/* Brand column */}
        <div className="md:col-span-4 space-y-6">
          <a href="#" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center">
              <Activity className="h-4.5 w-4.5 text-lime-accent" />
            </div>
            <span className="font-mono text-sm font-extrabold uppercase tracking-tight text-black">
              State<span className="text-zinc-400 font-light">.AI</span>
            </span>
          </a>
          <p className="text-[11px] text-zinc-500 leading-relaxed max-w-xs">
            State AI builds autonomous, conversational voice agents designed to qualify leads, book viewings, and update CRMs for top real estate agencies.
          </p>
          <div className="space-y-2 text-[10px] text-zinc-450 font-mono">
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" />
              <span>team@stateai.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" />
              <span>+1 (800) 555-STATE</span>
            </div>
          </div>
        </div>

        {/* Directory columns */}
        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          
          {/* Product */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">Product</h4>
            <ul className="space-y-2.5 text-xs text-zinc-650">
              <li><a href="#features" className="hover:text-black transition-colors">Voice Agents</a></li>
              <li><a href="#integrations" className="hover:text-black transition-colors">CRM Sync</a></li>
              <li><a href="#dashboard-preview" className="hover:text-black transition-colors">Live Dashboard</a></li>
              <li><a href="#pricing" className="hover:text-black transition-colors">Pricing Options</a></li>
            </ul>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">Features</h4>
            <ul className="space-y-2.5 text-xs text-zinc-650">
              <li><a href="#features" className="hover:text-black transition-colors">Call Answering</a></li>
              <li><a href="#features" className="hover:text-black transition-colors">Lead Scoring</a></li>
              <li><a href="#features" className="hover:text-black transition-colors">Calendar Sync</a></li>
              <li><a href="#features" className="hover:text-black transition-colors">SMS & WhatsApp</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">Resources</h4>
            <ul className="space-y-2.5 text-xs text-zinc-650">
              <li><a href="#" className="hover:text-black transition-colors">Blog Insights</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-black transition-colors">System Status</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Developer APIs</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">Legal</h4>
            <ul className="space-y-2.5 text-xs text-zinc-650">
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-black transition-colors">GDPR & Compliance</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Security Policy</a></li>
            </ul>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-zinc-150 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-400 font-mono">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <span>© {currentYear} State AI Technologies, Inc. All rights reserved.</span>
          <span className="text-zinc-300 hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5">
            Powered by <span className="text-zinc-600 font-bold">State AI</span> — <a href="https://stateai.in" target="_blank" rel="noopener noreferrer" className="text-black font-bold hover:underline">https://stateai.in</a>
          </span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-black">Twitter</a>
          <a href="#" className="hover:text-black">LinkedIn</a>
          <a href="#" className="hover:text-black">GitHub</a>
        </div>
      </div>
    </footer>
  );
}

'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, User, Mail, Building, Phone, CheckCircle2, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  // Focus trap and escape key handler
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const container = document.getElementById('booking-modal-box');
        if (!container) return;

        const focusable = container.querySelectorAll(
          'button, input, textarea, [tabindex="0"]'
        );
        if (focusable.length === 0) return;

        const first = focusable[0] as HTMLElement;
        const last = focusable[focusable.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Auto focus close option after transition
    const closeBtn = document.getElementById('booking-modal-close-btn');
    if (closeBtn) {
      const timer = setTimeout(() => closeBtn.focus(), 100);
      return () => {
        clearTimeout(timer);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const dates = [
    { label: 'Thu, Jul 9', value: '2026-07-09' },
    { label: 'Fri, Jul 10', value: '2026-07-10' },
    { label: 'Mon, Jul 13', value: '2026-07-13' },
    { label: 'Tue, Jul 14', value: '2026-07-14' },
    { label: 'Wed, Jul 15', value: '2026-07-15' },
  ];

  const times = ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !formData.name || !formData.email) return;
    
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/book-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          date: selectedDate,
          time: selectedTime,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStep(2);
      } else {
        throw new Error(data.message || 'Failed to register reservation. Please check fields.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Connection failure. Please try again.';
      setErrorMsg(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime(null);
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    setErrorMsg(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
      {/* Background Overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
      />

      {/* Modal Box */}
      <motion.div
        id="booking-modal-box"
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg bg-white border border-zinc-200 shadow-[0_30px_70px_rgba(0,0,0,0.2)] rounded-[32px] overflow-hidden relative z-10 p-6 md:p-8"
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          id="booking-modal-close-btn"
          aria-label="Close booking modal"
          className="absolute top-6 right-6 p-1.5 rounded-full hover:bg-zinc-100 text-zinc-400 hover:text-black transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <X className="h-5 w-5" />
        </button>

        {step === 1 ? (
          /* STEP 1: Scheduler and Details Form */
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Header */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-150 text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                <Sparkles className="h-3 w-3 text-black" />
                Live Demo Setup
              </div>
              <h3 className="text-xl font-extrabold text-black tracking-tight">Book Your State AI Demo</h3>
              <p className="text-xs text-zinc-500 leading-normal">
                Schedule a 15-minute live calling simulation with our team. See the CRM integration and custom voice options live.
              </p>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-100 flex items-start gap-2.5 text-red-700 text-[11px] leading-relaxed">
                <AlertCircle className="h-4.5 w-4.5 text-red-500 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Date Picker */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold font-mono uppercase text-zinc-400 block">1. Select Preferred Date</label>
              <div className="grid grid-cols-5 gap-2">
                {dates.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setSelectedDate(d.value)}
                    className={`py-2 px-1 rounded-xl text-[10px] font-bold font-mono tracking-tight text-center border cursor-pointer transition-all ${
                      selectedDate === d.value
                        ? 'bg-black text-white border-black'
                        : 'bg-zinc-50 text-zinc-650 border-zinc-200 hover:border-zinc-350'
                    }`}
                  >
                    {d.label.split(',')[0]}
                    <span className="block text-[8px] font-light mt-0.5">{d.label.split(',')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Picker */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold font-mono uppercase text-zinc-400 block">2. Select Preferred Time</label>
              <div className="flex flex-wrap gap-2">
                {times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTime(t)}
                    className={`py-2 px-3.5 rounded-xl text-[10px] font-mono font-bold border cursor-pointer transition-all ${
                      selectedTime === t
                        ? 'bg-black text-white border-black'
                        : 'bg-zinc-50 text-zinc-650 border-zinc-200 hover:border-zinc-350'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Details */}
            <div className="space-y-3.5">
              <label className="text-[9px] font-bold font-mono uppercase text-zinc-400 block">3. Contact Information</label>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Name */}
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>
                
                {/* Email */}
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                {/* Phone */}
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                {/* Company Name */}
                <div className="relative">
                  <Building className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Company Name"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                {/* Message (Optional) */}
                <div className="col-span-1 md:col-span-2 relative">
                  <MessageSquare className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                  <textarea
                    placeholder="Message (optional)"
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-black focus:bg-white transition-all resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !selectedDate || !selectedTime || !formData.name || !formData.email || !formData.phone || !formData.company}
              className="w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider bg-lime-accent text-black border border-black/10 shadow-lg cursor-pointer disabled:bg-zinc-150 disabled:text-zinc-405 disabled:border-zinc-200 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                  <span>Scheduling...</span>
                </>
              ) : (
                <span>Confirm Reservation</span>
              )}
            </button>

          </form>
        ) : (
          /* STEP 2: Success state */
          <div className="text-center py-8 space-y-6">
            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-250 flex items-center justify-center text-emerald-650">
                <CheckCircle2 className="h-10 w-10" />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-extrabold text-black">Demo Reservation Confirmed!</h3>
              <p className="text-xs text-zinc-550 max-w-sm mx-auto leading-relaxed font-normal">
                Your demo has been successfully scheduled. We&apos;ll send a confirmation email shortly.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 text-left max-w-sm mx-auto space-y-2.5 text-[11px] text-zinc-600 font-mono">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-zinc-450" />
                <span>Date: {selectedDate}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-zinc-450" />
                <span>Time: {selectedTime}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-zinc-450" />
                <span>Host Invite: info@stateai.in</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-black text-white hover:bg-zinc-900 shadow-md cursor-pointer transition-transform active:scale-95"
            >
              Close Window
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
}

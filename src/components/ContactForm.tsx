"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("General Consultation");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleServiceSelect = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setService(customEvent.detail);
      }
    };
    window.addEventListener('selectService', handleServiceSelect);
    return () => window.removeEventListener('selectService', handleServiceSelect);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, service, message })
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSuccess(true);
      setName("");
      setPhone("");
      setMessage("");
      setService("General Consultation");
      
      // Auto dismiss success after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface-container-lowest p-6 md:p-10 rounded-2xl shadow-xl relative overflow-hidden">
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary/95 backdrop-blur-md z-20 flex flex-col items-center justify-center text-white p-8 text-center"
          >
            <span className="material-symbols-outlined text-6xl mb-4">check_circle</span>
            <h3 className="text-3xl font-headline font-bold mb-2">Request Sent!</h3>
            <p className="text-white/80">Thank you, we have received your appointment request. Our reception will call you back shortly to confirm.</p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="mt-8 px-6 py-2 bg-white text-primary rounded-xl font-headline font-bold hover:bg-white/90 transition-colors"
            >
              Done
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-headline font-bold text-on-surface">Full Name</label>
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 transition-all outline-none" 
              placeholder="John Doe" 
              type="text" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-headline font-bold text-on-surface">Phone Number</label>
            <input 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 transition-all outline-none" 
              placeholder="+91 00000 00000" 
              type="tel" 
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-headline font-bold text-on-surface">Service Interested In</label>
          <select 
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 transition-all outline-none"
          >
            <option>Dental Implants</option>
            <option>Smile Makeover</option>
            <option>Root Canal</option>
            <option>General Consultation</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-headline font-bold text-on-surface">Message (Optional)</label>
          <textarea 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-transparent border-0 border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 transition-all resize-none outline-none" 
            placeholder="How can we help you?" 
            rows={3}
          ></textarea>
        </div>
        
        {error && <p className="text-error text-sm font-medium">{error}</p>}
        
        <button 
          disabled={isSubmitting}
          type="submit" 
          className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-5 rounded-xl font-headline font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center"
        >
          {isSubmitting ? (
            <motion.span 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="material-symbols-outlined"
            >
              sync
            </motion.span>
          ) : (
            "Submit Appointment Request"
          )}
        </button>
      </form>
    </div>
  );
}

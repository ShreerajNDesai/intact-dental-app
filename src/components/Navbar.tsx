"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

import Image from 'next/image';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#practice", label: "Our Practice" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 backdrop-blur-md transition-all duration-300 ${
      scrolled ? 'bg-white/90 dark:bg-slate-900/90 border-b border-teal-500/10 shadow-sm py-4' : 'bg-transparent py-6'
    }`}>
      <div className="flex justify-between items-center px-6 md:px-8 max-w-7xl mx-auto">
        <div className={`flex items-center gap-3 text-xl font-bold font-headline tracking-tight transition-colors ${
          scrolled || isOpen ? 'text-teal-900 dark:text-teal-50' : 'text-white'
        }`}>
          <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm flex items-center justify-center px-2 py-1">
            <Image src="/logo.png" alt="Intact Dental Logo" width={64} height={42} className="object-contain" priority />
          </div>
          <span>32 Intact Dental</span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.label}
              href={link.href} 
              className={`font-headline transition-opacity duration-200 font-medium ${scrolled ? 'text-slate-600 hover:text-teal-600' : 'text-white/80 hover:text-white'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <a href="tel:+919876543210" className="hidden md:block bg-primary text-on-primary px-6 py-2.5 rounded-xl font-headline font-semibold scale-95 active:scale-90 transition-transform hover:opacity-90">
          Call Now
        </a>

        {/* Hamburger Icon */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden flex items-center justify-center p-2 text-3xl transition-colors ${scrolled || isOpen ? 'text-teal-900 dark:text-white' : 'text-white'}`}
        >
          <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl shadow-2xl py-10 px-6 flex flex-col space-y-6 md:hidden text-center border-t border-teal-500/10"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-headline font-bold text-slate-800 dark:text-teal-50 hover:text-primary transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <a 
              href="tel:+919876543210" 
              onClick={() => setIsOpen(false)}
              className="bg-primary text-white mt-8 px-6 py-5 rounded-xl font-headline font-bold text-xl w-full active:scale-95 transition-transform"
            >
              Consult Dr. Natasha
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

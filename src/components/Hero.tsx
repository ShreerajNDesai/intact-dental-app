"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 hero-overlay z-10"></div>
        <Image 
          src="/clinic.png" 
          alt="Modern Dental Clinic" 
          fill 
          priority
          className="object-cover"
        />
      </div>
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl pt-24 pb-16 md:pt-20 md:pb-0 text-center md:text-left"
        >
          <motion.div variants={childVariants}> 
            <span className="inline-block px-4 py-1.5 rounded-full text-primary-fixed border border-primary/20 mb-6 font-label text-xs uppercase tracking-widest bg-white/10 backdrop-blur-sm">
              Est. 2007 • Premium Care
            </span>
          </motion.div>
          
          <motion.h1 variants={childVariants} className="text-5xl md:text-7xl font-headline font-extrabold text-white leading-[1.1] mb-6 md:mb-8 tracking-tight">
            Gentle &amp; Expert Dental Care in{" "}
            <span className="animate-shimmer-text bg-white/10 px-2 rounded-lg inline-block">Marol, Mumbai</span>
          </motion.h1>
          
          <motion.p variants={childVariants} className="text-lg sm:text-xl md:text-2xl text-white/80 mb-10 leading-relaxed font-light max-w-2xl mx-auto md:mx-0">
            Experience the future of dentistry with our <span className="relative inline-block whitespace-nowrap px-2 z-10 mx-1"><span className="absolute inset-0 bg-primary skew-x-[-12deg] -rotate-[3deg] rounded-[4px] -z-10 w-[110%] -left-[5%] h-[105%] bottom-0 shadow-[0_4px_10px_rgba(44,122,123,0.3)] mt-0.5 pointer-events-none"></span><span className="relative text-white font-extrabold tracking-wide backdrop-blur-[2px]">Painless</span></span> methodology and state-of-the-art precision.
          </motion.p>
          
          <motion.div variants={childVariants} className="flex flex-col sm:flex-row gap-4 w-full justify-center md:justify-start">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 md:px-10 py-4 md:py-5 rounded-xl text-md md:text-lg font-headline font-bold shadow-2xl hover:-translate-y-[2px] hover:shadow-primary/50 transition-all duration-300 active:scale-95"
            >
              Book Your Appointment
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 md:px-10 py-4 md:py-5 rounded-xl text-md md:text-lg font-headline font-bold shadow-2xl hover:-translate-y-[2px] hover:bg-white/20 hover:shadow-white/20 transition-all duration-300 active:scale-95"
            >
              View Our Services
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

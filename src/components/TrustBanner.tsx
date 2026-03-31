"use client";
import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function TrustBanner() {
  return (
    <div className="relative z-30 -mt-8 sm:-mt-12 md:-mt-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="bg-surface-container-lowest grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 p-6 md:p-10 rounded-2xl shadow-xl border border-outline-variant/10"
      >
        <motion.div variants={itemVariants} className="flex items-center space-x-5 group">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-3xl">verified_user</span>
          </div>
          <div>
            <div className="text-2xl font-headline font-bold">17+ Years</div>
            <div className="text-secondary text-sm">Clinical Excellence</div>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex items-center space-x-5 group">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-3xl">workspace_premium</span>
          </div>
          <div>
            <div className="text-2xl font-headline font-bold">Dr. Natasha Wagle</div>
            <div className="text-secondary text-sm">MDS &amp; Implantologist</div>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex items-center space-x-5 group">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-3xl">star</span>
          </div>
          <div>
            <div className="text-2xl font-headline font-bold">4.9/5 Rating</div>
            <div className="text-secondary text-sm">500+ Patient Reviews</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

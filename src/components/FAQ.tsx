"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { faqData } from '@/lib/data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-32 bg-surface-container-low" id="faq">
      <div className="max-w-3xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Knowledge Base</span>
          <h2 className="text-4xl font-headline font-bold mt-4">Common Inquiries</h2>
        </div>
        
        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div key={index} className="bg-white rounded-2xl border border-outline-variant/10 overflow-hidden">
                <button 
                  onClick={() => toggleOpen(index)}
                  className="w-full flex justify-between items-center p-6 cursor-pointer text-left"
                >
                  <h4 className="font-headline font-bold text-lg">{faq.question}</h4>
                  <motion.span 
                    initial={false}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="material-symbols-outlined shrink-0"
                  >
                    add
                  </motion.span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: "auto" },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="p-6 pt-0 text-secondary leading-relaxed border-t border-surface">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

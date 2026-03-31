"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactCompareSlider, ReactCompareSliderHandle } from 'react-compare-slider';
import { patientTransformations, blurDataURLBase64 } from '@/lib/data';

export default function Transformations() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCase = patientTransformations[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % patientTransformations.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + patientTransformations.length) % patientTransformations.length);

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-surface to-surface-container-low relative overflow-hidden" id="transformations">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Real Results</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold mt-4 mb-6 leading-tight">
            Witness the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">Transformation</span>
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
            We believe in creating beautiful, healthy smiles that change lives. Explore the stunning results achieved by our master clinicians.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-white/80 backdrop-blur-2xl rounded-3xl p-4 md:p-6 shadow-2xl shadow-primary/5 ring-1 ring-slate-900/5 border border-white"
        >
          {/* Main Slider Area */}
          <div className="w-full aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden relative shadow-inner isolate group bg-slate-100">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeCase.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full"
              >
                <ReactCompareSlider
                  className="w-full h-full"
                  handle={
                    <ReactCompareSliderHandle 
                      buttonStyle={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: 'white',
                        color: '#2C7A7B',
                        boxShadow: '0 10px 30px -5px rgba(44, 122, 123, 0.4), 0 0 0 4px rgba(255, 255, 255, 0.4)',
                        border: 'none',
                        backdropFilter: 'blur(8px)',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      linesStyle={{
                        width: '2px',
                        backgroundColor: 'white',
                        opacity: 0.9,
                        boxShadow: '0 0 15px rgba(44, 122, 123, 0.6)'
                      }}
                      className="hover:scale-110 active:scale-95 transition-transform duration-300 z-50 transform"
                    />
                  }
                  itemOne={
                    <div className="w-full h-full relative">
                      <Image 
                        src={activeCase.beforeImage}
                        alt="Before Treatment" 
                        fill 
                        className="object-cover" 
                        placeholder="blur" 
                        blurDataURL={blurDataURLBase64} 
                      />
                      <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-white/90 text-slate-800 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-md shadow-xl z-10 pointer-events-none transition-transform group-hover:-translate-y-1">
                        Before
                      </div>
                    </div>
                  }
                  itemTwo={
                    <div className="w-full h-full relative">
                      <Image 
                        src={activeCase.afterImage} 
                        alt="After Treatment" 
                        fill 
                        className="object-cover" 
                        placeholder="blur" 
                        blurDataURL={blurDataURLBase64} 
                      />
                      <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-primary text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg shadow-primary/30 z-10 pointer-events-none transition-transform group-hover:-translate-y-1">
                        After
                      </div>
                    </div>
                  }
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Context & Selection */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 px-2">
            <div className="max-w-md">
              <h3 className="text-2xl font-headline font-bold text-slate-800 tracking-tight">{activeCase.title}</h3>
              <p className="text-secondary mt-2 leading-relaxed text-sm md:text-base">{activeCase.description}</p>
            </div>
            
            {/* Carousel Controls & Thumbnails */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Prev Button */}
              <button 
                onClick={handlePrev}
                className="w-10 h-10 shrink-0 rounded-full bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary/5 shadow-sm border border-slate-200 transition-all hover:-translate-x-0.5"
                aria-label="Previous Transformation"
              >
                <span className="material-symbols-outlined text-xl">chevron_left</span>
              </button>

              <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0 snap-x scrollbar-hide">
                {patientTransformations.map((transform, index) => (
                  <button 
                    key={transform.id}
                    onClick={() => setActiveIndex(index)}
                    className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden transition-all duration-300 flex-shrink-0 snap-start shadow-sm border-2 ${
                      activeIndex === index 
                      ? 'border-primary ring-2 ring-primary/20 ring-offset-2 scale-100' 
                      : 'border-white opacity-60 hover:opacity-100 hover:scale-105 hover:shadow-md'
                    }`}
                    aria-label={`View ${transform.title}`}
                  >
                    <Image src={transform.afterImage} alt={`Thumbnail for ${transform.title}`} fill className="object-cover" />
                    {activeIndex === index && (
                      <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
                    )}
                  </button>
                ))}
              </div>

              {/* Next Button */}
              <button 
                onClick={handleNext}
                className="w-10 h-10 shrink-0 rounded-full bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:bg-primary/5 shadow-sm border border-slate-200 transition-all hover:translate-x-0.5"
                aria-label="Next Transformation"
              >
                <span className="material-symbols-outlined text-xl">chevron_right</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

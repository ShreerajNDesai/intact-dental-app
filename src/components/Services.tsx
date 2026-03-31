"use client";
import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';

import { servicesData, blurDataURLBase64 } from '@/lib/data';

function TiltCard({ service, index }: { service: any, index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const transform = useMotionTemplate`rotateX(${mouseXSpring}deg) rotateY(${mouseYSpring}deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!e.currentTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(yPct * -10);
    y.set(xPct * 10);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-50px" }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform, transformStyle: "preserve-3d" }}
        className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group h-full cursor-pointer relative"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none" style={{ transform: "translateZ(50px)" }} />
        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-on-primary transition-all" style={{ transform: "translateZ(30px)" }}>
          <span className="material-symbols-outlined text-3xl">{service.icon}</span>
        </div>
        <h3 className="text-2xl font-headline font-bold mb-4" style={{ transform: "translateZ(40px)" }}>{service.title}</h3>
        <p className="text-secondary leading-relaxed mb-6" style={{ transform: "translateZ(20px)" }}>{service.description}</p>
        <div className="w-full h-48 relative mb-6 rounded-xl overflow-hidden" style={{ transform: "translateZ(50px)" }}>
          <Image 
            src={service.image} 
            alt={service.title} 
            fill 
            placeholder="blur"
            blurDataURL={blurDataURLBase64}
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
          />
        </div>
        <button 
          onClick={() => {
            const el = document.getElementById('contact');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
              window.dispatchEvent(new CustomEvent('selectService', { detail: service.title }));
            }
          }}
          className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all mt-auto group/btn" 
          style={{ transform: "translateZ(30px)" }}
        >
          Learn More <span className="material-symbols-outlined text-sm ml-1 group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const visibleServices = showAll ? servicesData : servicesData.slice(0, 6);

  return (
    <section className="py-32 bg-surface-container-low" id="services">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Advanced Solutions</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold mt-4">Precision Services</h2>
        </motion.div>
        
        <div className="relative pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleServices.map((service, index) => (
              <TiltCard key={index} service={service} index={index} />
            ))}
          </div>
          
          {!showAll && (
            <div className="absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-t from-[#f7f9fb] via-[#f7f9fb]/80 to-transparent flex items-end justify-center pb-8 z-10 pointer-events-auto backdrop-blur-[2px]">
              <button 
                onClick={() => setShowAll(true)}
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-headline font-bold shadow-xl hover:-translate-y-1 hover:shadow-primary/30 transition-all duration-300 flex items-center gap-2"
              >
                View All Services <span className="material-symbols-outlined text-xl">expand_more</span>
              </button>
            </div>
          )}
          
          {showAll && (
            <div className="flex justify-center mt-12">
              <button 
                onClick={() => {
                  setShowAll(false);
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-surface text-primary border border-primary/20 px-8 py-3 rounded-xl font-headline font-bold shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex items-center gap-2"
              >
                Show Less <span className="material-symbols-outlined text-xl">expand_less</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

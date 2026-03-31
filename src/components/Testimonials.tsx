"use client";
import React from 'react';

import { testimonialsData } from '@/lib/data';

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-surface" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-12 md:mb-16">
        <div className="text-center">
          <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Shared Stories</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold mt-4">What Our Patients Say</h2>
        </div>
      </div>
      
      <div className="mask-fade-right overflow-hidden relative">
        <div className="flex space-x-6 md:space-x-8 whitespace-nowrap py-6 md:py-10 animate-marquee-slow hover:[animation-play-state:paused] flex-nowrap w-max px-4">
          {[...testimonialsData, ...testimonialsData, ...testimonialsData].map((testimonial, i) => (
            <div key={i} className="w-[85vw] sm:w-[400px] bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/20 inline-block align-top whitespace-normal break-words">
              <div className="flex text-primary mb-4">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
              </div>
              <p className="text-on-surface leading-relaxed italic mb-6 text-sm sm:text-base">
                {testimonial.text}
              </p>
              <div className="flex items-center space-x-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-secondary-container shrink-0"></div>
                <div>
                  <p className="font-headline font-bold text-sm sm:text-base">{testimonial.author}</p>
                  <p className="text-secondary text-xs">{testimonial.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

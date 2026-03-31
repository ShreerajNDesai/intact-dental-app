"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Transformations from '@/components/Transformations';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import TrustBanner from '@/components/TrustBanner';

function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Trust Banner */}
      <TrustBanner />

      {/* About Section */}
      <section className="py-20 md:py-32 bg-surface" id="practice">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeInUp className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
              <div className="w-full aspect-[4/5] relative">
                <Image src="/doctor.png" alt="Dr. Natasha Wagle" fill className="object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/80 backdrop-blur-xl rounded-xl border border-white/20">
                <p className="text-primary font-headline font-bold text-lg mb-1">Dr. Natasha Wagle</p>
                <p className="text-secondary text-sm font-medium">BDS, MDS (French Implantology Certified)</p>
              </div>
            </div>
          </FadeInUp>
          <FadeInUp delay={0.2}>
            <span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Leading Specialist</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold mt-4 mb-8 leading-tight">Expertise Rooted in <span className="text-primary">Clinical Perfection</span></h2>
            <p className="text-secondary text-lg leading-relaxed mb-8">
              Dr. Natasha Wagle brings over 17 years of experience to Marol, combining Mumbai's hospitality with global standards. Specializing in French Implantology, her approach focuses on preserving the integrity of your natural smile while utilizing advanced painless techniques.
            </p>
            <div className="space-y-6 mb-10">
              <div className="flex items-start space-x-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="font-headline font-bold">French Implant Certification</p>
                  <p className="text-secondary text-sm">Global standards in osseointegration and aesthetics.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                <div>
                  <p className="font-headline font-bold">Comprehensive Care</p>
                  <p className="text-secondary text-sm">From routine hygiene to complex reconstructive surgery.</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-xl font-headline font-semibold hover:bg-surface-dim transition-colors"
            >
              Read Full Profile
            </button>
          </FadeInUp>
        </div>
      </section>

      <Services />

      {/* Inside Our Clinic */}
      <section className="py-20 md:py-32 overflow-hidden bg-on-surface text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <FadeInUp className="w-full md:w-1/2">
            <span className="text-primary-fixed font-label text-xs uppercase tracking-[0.2em] font-bold">The Sanctuary</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold mt-4 mb-8">Modern Precision Meets <span className="text-primary-fixed">Patient Comfort</span></h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              We've designed our clinic in Marol to be a retreat. Minimalist interiors, HEPA filtration, and advanced sterilization units ensure your safety is never compromised.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl font-headline font-bold text-primary-fixed mb-1">100%</div>
                <p className="text-sm text-white/40">Sterile Environment</p>
              </div>
              <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                <div className="text-3xl font-headline font-bold text-primary-fixed mb-1">Digital</div>
                <p className="text-sm text-white/40">Imaging Lab</p>
              </div>
            </div>
          </FadeInUp>
          <FadeInUp delay={0.2} className="w-full md:w-1/2 relative mt-10 md:mt-0">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative z-0">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKeYGg44khUHegCuiqf3Te05JhyZ-dB5cHfvxozuQHFE9PDfhqR4ZECJipi49X0mpGx1KwLx263Xut0E045VBUrJR1Hi5vaeEptuqGV7U7MWqmRLFzNrjvZFl4sW8pyg_EscBzQVOg4exFzTYwcxcKF7sMbUJWdJ0Xaw1aFx7lCNshkOyIibOv0bVt01ALLiKpxTTQFUBbzCuEpf4RMNdVEJHdDqwoqrLgCCalvCrCf5oX0yUR3ZK9tgSK6JXU5DY-QpnhUJ_0I-0" alt="Clinic Interior" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-8 xl:-left-26 w-48 h-48 lg:w-56 lg:h-56 xl:w-54 xl:h-54 rounded-2xl overflow-hidden border-8 border-on-surface shadow-2xl hidden md:block z-10">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuC85ylc0dwM6L3FtoZ6-f38w3QPz5-EvaVtNqJbq11nsKHfIaK8kL3LdNLEh2bCqJ1aCwCBBfJA4Tjw_4CtaA79zuiviCFTz71S0gh8x_NXec2vb6buTmNMj-j2dRv9QObQG7HLSKoCtCUvAMjAkl3GYr7tYLAUgGKOJO1pks8BNUZ5yb130nWV4UeK6yvapd2mnF05VX8LSkMRq0PmaBAjeIQvaJsM6me7Gd4d72Oi3WUFH_ACc1610JZMh1q3LHnI_9dlWilOUSA" alt="Instruments" fill className="object-cover" />
            </div>
          </FadeInUp>
        </div>
      </section>

      <Transformations />

      <Testimonials />
      <FAQ />

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-surface" id="contact">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <FadeInUp className="lg:col-span-2">
            <h2 className="text-4xl font-headline font-bold mb-8">Start Your Journey to a <span className="text-primary">Perfect Smile</span></h2>
            <div className="space-y-8">
              <div className="flex items-center space-x-5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="font-headline font-bold">Our Location</p>
                  <p className="text-secondary text-sm">Shop No 5, Marol Maroshi Rd, Marol, Mumbai</p>
                </div>
              </div>
              <div className="flex items-center space-x-5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <p className="font-headline font-bold">Working Hours</p>
                  <p className="text-secondary text-sm">Mon - Sat: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="font-headline font-bold">Direct Line</p>
                  <p className="text-secondary text-sm">+91 98765 43210</p>
                </div>
              </div>

              {/* Socials Connection */}
              <div className="pt-8 mt-4 border-t border-outline-variant/30">
                <p className="font-headline font-semibold text-xs text-secondary mb-4 uppercase tracking-[0.2em]">Connect With Us</p>
                <div className="flex items-center gap-4">
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 border border-outline-variant/20 group" aria-label="WhatsApp">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                    </svg>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-[#E1306C] hover:bg-gradient-to-tr hover:from-[#fd5949] hover:to-[#d6249f] hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 border border-outline-variant/20 group" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 border border-outline-variant/20 group" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                    </svg>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all shadow-sm hover:shadow-md hover:-translate-y-1 border border-outline-variant/20 group" aria-label="LinkedIn">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                      <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </FadeInUp>
          <FadeInUp delay={0.2} className="lg:col-span-3">
            <ContactForm />
          </FadeInUp>
        </div>

        {/* Map Location Embed */}
        <FadeInUp delay={0.3} className="max-w-7xl mx-auto px-6 md:px-8 mt-16 md:mt-24">
          <div className="w-full h-80 md:h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/50 relative group">
            <div className="absolute inset-0 bg-primary/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <iframe 
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyB2NIWI3Tv9iDPrlnowr_0ZqZWoAQydKJU&q=32%20Intact%20dental%20clinic-%20Dr%20Natasha%20Wagle%2C%20VICMON%2C%20Marol%20Church%20Road%2C%20opposite%20garden%20nursery%20school%2C%20Bori%20Colony%2C%20Vijay%20Nagar%20Colony%20West%2C%20Marol%2C%20Andheri%20East%2C%20Mumbai%2C%20Maharashtra%2C%20India"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[30%] contrast-[110%] group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </FadeInUp>
      </section>

      <Footer />
    </main>
  );
}

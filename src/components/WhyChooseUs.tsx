"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
// Icon yang lebih "High-End"
import { Award, ShieldCheck, Component, Coffee } from "lucide-react";

const reasons = [
  {
    icon: Award, // Melambangkan Master/Certified
    title: "Master Barbers",
    description: "Certified artisans with decades of combined experience in classic and modern grooming."
  },
  {
    icon: ShieldCheck, // Melambangkan Hygiene/Safety
    title: "Clinical Hygiene",
    description: "Ultra-sanitized tools and single-use linens for a safe, worry-free premium experience."
  },
  {
    icon: Component, // Melambangkan Tools yang teknikal/presisi
    title: "Elite Equipment",
    description: "Crafted with the world's finest shears and clippers for unmatched cutting precision."
  },
  {
    icon: Coffee, 
    title: "Lounge Comfort",
    description: "Relax in our sophisticated studio with complimentary premium coffee and spirits."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-32 bg-[#020202] text-white relative overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.02] pointer-events-none hidden xl:block">
        <h2 className="text-[20rem] font-black tracking-tighter leading-none select-none">
          ELITE
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Text & Features */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <span className="text-[#d4af37] text-[10px] md:text-xs font-bold tracking-[0.8em] uppercase mb-6 block">
            Our Excellence
          </span>
          <h2 className="text-4xl md:text-6xl font-serif italic mb-10 tracking-tight leading-tight">
            Why Gentlemen <br /> 
            <span className="text-[#d4af37]">Choose Our Blade</span>
          </h2>
          
          <p className="text-sm md:text-base text-white/40 font-light leading-relaxed mb-12 max-w-md tracking-wide">
            We don&apos;t just cut hair; we sculpt confidence. Every detail is a testament to our commitment to the modern man.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            {reasons.map((reason, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col gap-5"
              >
                {/* ICON BOX - Diamond Style */}
                <div className="relative w-12 h-12 flex items-center justify-center border border-[#d4af37]/30 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 rotate-45">
                  <div className="-rotate-45">
                    <reason.icon size={20} strokeWidth={1.5} />
                  </div>
                  {/* Subtle Glow */}
                  <div className="absolute inset-0 bg-[#d4af37]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">
                    {reason.title}
                  </h4>
                  <p className="text-[13px] text-white/40 leading-relaxed font-light tracking-wide">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Right Side Image Layering */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative group"
        >
          {/* External Border Frame */}
          <div className="absolute -inset-4 border border-[#d4af37]/20 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 pointer-events-none" />
          
          <div className="relative aspect-[4/5] overflow-hidden grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000">
            <Image
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury Barbershop Experience"
              fill
              className="object-cover transition-transform duration-[3s] scale-110 group-hover:scale-100 brightness-75"
            />
            
            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent opacity-80" />
            
            {/* Signature Floating Badge */}
            <div className="absolute bottom-8 right-8 bg-[#d4af37] p-8 text-black hidden sm:block shadow-[20px_20px_60px_rgba(0,0,0,0.5)]">
              <p className="text-[9px] font-black uppercase tracking-[0.5em] mb-2 opacity-70">Heritage</p>
              <p className="text-3xl font-serif italic font-bold leading-none">The Elite</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
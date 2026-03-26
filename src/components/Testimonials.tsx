"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: "01",
    name: "Andi Saputra",
    role: "Regular Customer",
    text: "The best barbershop in Jakarta! The precision and style are unmatched. I've been a regular for 2 years and never disappointed."
  },
  {
    id: "02",
    name: "Budi Wijaya",
    role: "Business Executive",
    text: "Luxurious ambience, premium tools, and expert hands. Perfect for someone who values quality grooming and a sharp professional look."
  },
  {
    id: "03",
    name: "Rendy Pratama",
    role: "Professional Athlete",
    text: "Sharpest fade I've ever had. If you're looking for a barbershop that actually cares about your look, this is definitely the place."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-[#020202] relative overflow-hidden z-10 font-sans">
      
      {/* Background Atmosphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4af37]/[0.03] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#d4af37]/[0.02] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#d4af37] text-[10px] md:text-xs font-bold tracking-[0.8em] uppercase mb-4 block">
              Our Feedback
            </span>
            <h3 className="text-4xl md:text-6xl font-serif italic text-white mb-8 tracking-tight">
              Gentlemen&apos;s <span className="text-[#d4af37]">Voice</span>
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-[#d4af37]/20" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#d4af37]" />
              <div className="h-px w-12 bg-[#d4af37]/20" />
            </div>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#020202] p-12 relative group overflow-hidden"
            >
              {/* Decorative Quote Icon */}
              <Quote 
                className="absolute -top-4 -right-4 text-[#d4af37]/[0.03] group-hover:text-[#d4af37]/[0.07] transition-all duration-700 rotate-12" 
                size={160} 
              />
              
              <div className="relative z-10 h-full flex flex-col">
                {/* ID Number */}
                <span className="text-[10px] font-bold text-[#d4af37] tracking-[0.4em] mb-8 block">
                  {testi.id} / TESTIMONY
                </span>

                {/* Stars Rating */}
                <div className="flex gap-1.5 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={12} 
                      className="fill-[#d4af37] text-[#d4af37] opacity-80 group-hover:scale-110 transition-transform duration-300" 
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-white/60 font-light leading-relaxed mb-12 italic text-lg tracking-wide group-hover:text-white transition-colors duration-500">
                  &ldquo;{testi.text}&rdquo;
                </p>
                
                {/* Author Info */}
                <div className="mt-auto pt-8 border-t border-white/5">
                  <h4 className="text-xl font-serif italic text-white tracking-wide mb-1 group-hover:text-[#d4af37] transition-colors">
                    {testi.name}
                  </h4>
                  <p className="text-[#d4af37]/60 text-[10px] font-bold uppercase tracking-[0.3em]">
                    {testi.role}
                  </p>
                </div>
              </div>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#d4af37] group-hover:w-full transition-all duration-700 ease-in-out" />
            </motion.div>
          ))}
        </div>

        {/* TRUST BADGE / GOOGLE REVIEW CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-4 px-6 py-3 border border-white/5 bg-white/[0.02] rounded-full">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#020202] bg-zinc-800 flex items-center justify-center text-[10px] font-bold">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">
              Trusted by <span className="text-white font-bold">500+ Gentlemen</span> in Jakarta
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
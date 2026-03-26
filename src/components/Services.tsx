"use client";

import React from "react";
import { motion } from "framer-motion";
// Pake icon yang lebih spesifik:
// Scissors = Haircut
// Languages (atau Shovel/DraftingCompass) buat Beard karena butuh presisi alat
// Sparkles = Styling/Finish
// Baby = Kids
import { Scissors, Ruler, Sparkles, Baby } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Signature Haircut",
    description: "Custom fades, classic taper, and precision scissor work tailored to your unique head shape and style.",
    price: "100K",
    icon: Scissors, // Gunting klasik
  },
  {
    id: "02",
    title: "Beard Sculpture",
    description: "Expert beard grooming with hot towel therapy and straight razor lining for a sharp, refined look.",
    price: "60K",
    icon: Ruler, // Melambangkan presisi ukiran jenggot
  },
  {
    id: "03",
    title: "The Royal Flush",
    description: "Full service including haircut, beard trim, and premium styling with our signature hair tonic.",
    price: "150K",
    icon: Sparkles, // Melambangkan hasil akhir yang kinclong/premium
  },
  {
    id: "04",
    title: "Young Gentleman",
    description: "A patient and stylish grooming experience for the little pros. Making the haircut fun and easy.",
    price: "75K",
    icon: Baby, // Lebih pas buat Kids Cut
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#020202] text-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#d4af37] text-[10px] md:text-xs font-bold tracking-[0.8em] uppercase mb-4 block">
              The Art of Grooming
            </span>
            <h2 className="text-4xl md:text-6xl font-serif italic mb-8 tracking-tight">
              Our Professional <span className="text-[#d4af37]">Craft</span>
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] w-12 bg-[#d4af37]/20" />
              <div className="w-2 h-2 rotate-45 border border-[#d4af37]" />
              <div className="h-[1px] w-12 bg-[#d4af37]/20" />
            </div>
          </motion.div>
        </div>

        {/* Services Grid - Border tipis elegant */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-10 bg-[#020202] overflow-hidden transition-all duration-700"
            >
              <div className="relative z-10 h-full flex flex-col">
                
                {/* ICON SECTION - Lebih Standout */}
                <div className="mb-12 relative inline-flex">
                   <div className="relative z-10 p-4 border border-[#d4af37]/30 group-hover:border-[#d4af37] transition-all duration-500 rounded-xl group-hover:bg-[#d4af37]">
                      <service.icon 
                        size={32} 
                        strokeWidth={1.5}
                        className="text-[#d4af37] group-hover:text-black transition-colors duration-500" 
                      />
                   </div>
                   {/* Background Glow pas Hover */}
                   <div className="absolute inset-0 bg-[#d4af37]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                <h3 className="text-2xl font-serif mb-4 group-hover:text-[#d4af37] transition-colors duration-500">
                  {service.title}
                </h3>
                
                <p className="text-white/40 text-sm leading-relaxed mb-12 font-light tracking-wide group-hover:text-white/70 transition-colors">
                  {service.description}
                </p>

                <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-[#d4af37] font-bold tracking-[0.3em] uppercase mb-1">Investment</span>
                    <span className="text-xl font-bold tracking-tighter group-hover:scale-110 transition-transform origin-left duration-500">
                        {service.price}
                    </span>
                  </div>
                  
                  {/* Decorative Dot */}
                  <div className="w-1 h-1 bg-[#d4af37] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_10px_#d4af37]" />
                </div>
              </div>

              {/* Number Background Watermark */}
              <span className="absolute -bottom-4 -right-2 text-8xl font-black text-white/[0.03] group-hover:text-[#d4af37]/[0.07] transition-all duration-700 pointer-events-none italic">
                {service.id}
              </span>
            </motion.div>
          ))}
        </div>
        
        {/* Footer Info */}
        <div className="mt-20 flex flex-col items-center gap-4 opacity-30">
            <div className="h-10 w-[1px] bg-gradient-to-b from-[#d4af37] to-transparent" />
            <p className="text-[10px] tracking-[0.6em] uppercase text-white font-medium">All treatments include premium tonic & hot towel</p>
        </div>
      </div>
    </section>
  );
}
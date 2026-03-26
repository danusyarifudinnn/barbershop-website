"use client";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { Check, Flame, Zap } from "lucide-react";

const plans = [
  {
    name: "Classic Grooming",
    originalPrice: "150K",
    price: "100K",
    save: "Save 33%",
    features: ["Signature Haircut", "Professional Styling", "Hot Towel", "Free Drink"],
    tag: "Essential"
  },
  {
    name: "Royal Executive",
    originalPrice: "300K",
    price: "180K",
    save: "Save 40%",
    features: ["Haircut & Wash", "Beard Sculpting", "Face Massage", "Premium Pomade", "Gold Refreshment"],
    popular: true,
    tag: "Most Wanted"
  },
  {
    name: "The Gentleman",
    originalPrice: "220K",
    price: "140K",
    save: "Save 36%",
    features: ["Haircut & Wash", "Classic Beard Trim", "Hair Tonic", "Premium Refreshment"],
    tag: "Best Value"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#020202] text-white relative overflow-visible font-sans">
      
      {/* Soft gold glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4af37]/5 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 border border-[#d4af37]/30 bg-[#d4af37]/10 rounded-full text-[#d4af37] text-[9px] font-bold tracking-[0.3em] uppercase mb-4">
              <Zap size={10} fill="currentColor" /> Limited Time Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-serif italic text-white tracking-tight leading-none mb-2">
              Premium <span className="text-[#d4af37] drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">Deals</span>
            </h2>
            <p className="text-white/40 text-[10px] tracking-[0.4em] uppercase font-light italic">Invest in your first impression</p>
          </motion.div>
        </div>

        {/* Pricing Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              /* Diferensiasi Ukuran: Kartu popular lebih besar (scale-105), sisanya scale-95 */
              className={`relative group rounded-2xl transition-all duration-500 ${
                plan.popular 
                ? "z-20 scale-100 md:scale-105" 
                : "scale-100 md:scale-95 opacity-60 hover:opacity-100"
              }`}
            >
              
              {/* Golden Border Glow hanya untuk kartu tengah */}
              {plan.popular && (
                <div className="absolute inset-0 bg-[#d4af37]/20 rounded-2xl blur-md -z-10 animate-pulse" />
              )}

              {/* Card container - Padding dikecilkan (p-6) agar lebih compact */}
              <div className={`relative bg-[#0a0a0a] rounded-2xl p-6 lg:p-8 h-full flex flex-col overflow-hidden border ${
                plan.popular ? "border-[#d4af37]/50" : "border-white/5"
              } shadow-2xl transition-all duration-500`}>
                
                {/* Tag & Save Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col">
                    <span className={`text-[8px] font-black uppercase tracking-[0.3em] mb-1 ${
                        plan.popular ? "text-[#d4af37]" : "text-white/30"
                    }`}>
                        {plan.tag}
                    </span>
                    <h3 className="text-xl font-serif italic tracking-wide text-white group-hover:text-[#d4af37] transition-colors duration-500 leading-tight">
                      {plan.name}
                    </h3>
                  </div>
                  <div className="bg-[#d4af37] text-black text-[9px] font-black px-3 py-1 rounded-sm shadow-[0_0_15px_#d4af37]">
                    {plan.save}
                  </div>
                </div>
                
                {/* Pricing Area */}
                <div className="mb-6 flex flex-col pt-6 border-t border-white/5">
                  <span className="text-white/40 text-xs line-through font-serif italic mb-1">
                    IDR {plan.originalPrice}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-serif font-black italic tracking-tighter text-white">
                      IDR {plan.price.replace('IDR ', '')}
                    </span>
                  </div>
                </div>

                {/* Features List - Text dikecilkan (text-[12px]) */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-[12px] font-medium text-white/50 group-hover:text-white transition-colors">
                      <Check size={12} className="text-[#d4af37] flex-shrink-0" />
                      <span className="line-clamp-1">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href="https://wa.me/628983908836"
                  target="_blank"
                  className={`flex items-center justify-center gap-3 w-full py-4 rounded-lg text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 ${
                    plan.popular 
                    ? "bg-[#d4af37] text-black hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]" 
                    : "bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black"
                  }`}
                >
                  <span>Book Now</span>
                  <Zap size={12} fill="currentColor" />
                </Link>
              </div>

              {/* 🔥 Fire Effect - Disesuaikan ukurannya */}
              {plan.popular && (
                <div className="absolute -top-6 -right-4 z-[100] pointer-events-none">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      y: [0, -4, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center justify-center bg-red-600 p-2.5 rounded-full border-2 border-[#020202] shadow-lg"
                  >
                    <Flame size={20} fill="white" className="text-white" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-16 text-center opacity-20">
          <p className="text-[9px] tracking-[0.4em] uppercase text-white font-bold italic">
            *Limited slots daily • Prices include refreshments
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none" />
    </section>
  );
}
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Scissors, Zap, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32 bg-[#020202] text-center overflow-hidden relative z-10 border-t border-white/5">
      
      {/* Background Decor - Gunting Raksasa dengan Animasi Floating */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [45, 50, 45] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -right-20 text-[#d4af37]/5 pointer-events-none"
      >
        <Scissors size={600} />
      </motion.div>

      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [-15, -10, -15] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 text-[#d4af37]/5 pointer-events-none"
      >
        <Scissors size={400} />
      </motion.div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          {/* Badge Label */}
          <span className="inline-flex items-center gap-2 px-4 py-1 border border-[#d4af37]/30 bg-[#d4af37]/10 rounded-full text-[#d4af37] text-[10px] font-bold tracking-[0.4em] uppercase mb-8">
            <Zap size={12} fill="currentColor" /> Unleash Your Style
          </span>

          <h2 className="text-5xl md:text-8xl font-serif font-black italic mb-10 tracking-tighter text-white uppercase leading-[0.9]">
            Ready for your<br />
            <span className="text-[#d4af37] drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">next look?</span>
          </h2>

          <p className="text-sm md:text-base text-white/50 font-medium mb-12 tracking-[0.3em] uppercase max-w-2xl mx-auto leading-relaxed">
            Experience the ultimate grooming session where precision meets luxury. Your chair is waiting.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-block group"
          >
            {/* Glow Effect behind button */}
            <div className="absolute inset-0 bg-[#d4af37] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            
            <Link
              href="https://wa.me/628983908836"
              target="_blank"
              className="relative flex items-center gap-4 bg-[#d4af37] text-black px-10 md:px-16 py-6 text-sm font-black uppercase tracking-[0.4em] border border-[#d4af37] hover:bg-white hover:border-white transition-all duration-500 shadow-2xl"
            >
              Book via WhatsApp <MessageCircle size={18} fill="currentColor" />
            </Link>
          </motion.div>

          {/* Availability Info */}
          <div className="mt-12 flex items-center justify-center gap-8 opacity-30">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Open Daily</span>
              <span className="text-[9px]">10:00 - 21:00</span>
            </div>
            <div className="w-[1px] h-8 bg-white/20" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Premium Only</span>
              <span className="text-[9px]">Signature Service</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
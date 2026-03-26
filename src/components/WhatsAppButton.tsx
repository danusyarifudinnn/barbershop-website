"use client";
import { motion } from "framer-motion";

// Custom SVG Logo WhatsApp biar 100% mirip aslinya tapi warna sinkron
const WhatsAppIcon = ({ size = 28 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 0 5.415 0 12.054c0 2.123.542 4.197 1.594 6.02L0 24l6.117-1.605a11.803 11.803 0 005.925 1.599h.005c6.635 0 12.05-5.417 12.054-12.054a11.801 11.801 0 00-3.535-8.526z" />
  </svg>
);

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/628983908836"
      target="_blank"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-[100] group"
      aria-label="Contact on WhatsApp"
    >
      {/* Glow Effect behind the button */}
      <div className="absolute inset-0 bg-[#d4af37] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-full" />
      
      <div className="relative flex items-center bg-black border border-[#d4af37]/30 text-[#d4af37] p-4 rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.6)] group-hover:border-[#d4af37] transition-all duration-500 overflow-hidden">
        
        {/* Animated Background Slide on Hover */}
        <div className="absolute inset-0 bg-[#d4af37] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        
        <div className="relative z-10 flex items-center group-hover:text-black transition-colors duration-300">
          <WhatsAppIcon />
          
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[200px] group-hover:ml-3 transition-all duration-500 font-serif italic font-black uppercase tracking-[0.2em] text-xs">
            Book Now
          </span>
        </div>
      </div>
    </motion.a>
  );
}
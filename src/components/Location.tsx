"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail, Zap } from "lucide-react";

// Komponen SVG Instagram Custom biar gak error Build lagi
const InstagramIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Location() {
  return (
    <section id="location" className="py-32 bg-[#020202] relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1 border border-[#d4af37]/30 bg-[#d4af37]/10 rounded-full text-[#d4af37] text-[10px] font-bold tracking-[0.3em] uppercase mb-8">
              <Zap size={12} fill="currentColor" /> Visit The Shop
            </span>
            
            <h2 className="text-5xl md:text-7xl font-serif italic text-white tracking-tighter uppercase leading-none mb-12">
              Our <span className="text-[#d4af37] drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">Location</span>
            </h2>
            
            <div className="space-y-10 mb-12">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#d4af37]/50 transition-colors duration-500">
                  <MapPin className="text-[#d4af37]" size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] mb-2">Location</h4>
                  <p className="text-white/60 font-medium leading-relaxed max-w-sm text-sm uppercase tracking-wider">
                    Jl. Senopati No. 123, Kebayoran Baru, Jakarta Selatan, 12190
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#d4af37]/50 transition-colors duration-500">
                  <Clock className="text-[#d4af37]" size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] mb-2">Service Hours</h4>
                  <p className="text-white/60 font-medium text-sm uppercase tracking-wider mb-1">
                    Monday - Sunday: 10:00 - 21:00
                  </p>
                  <div className="inline-block px-2 py-0.5 bg-red-600/10 border border-red-600/20 text-red-500 text-[9px] font-black uppercase tracking-widest">
                    Last Booking: 20:30
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#d4af37]/50 transition-colors duration-500">
                  <Phone className="text-[#d4af37]" size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] mb-2">Direct Line</h4>
                  <p className="text-2xl font-serif italic text-white tracking-tight">
                    +62 898 3908 836
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a 
                href="https://instagram.com/blackbladebarber" 
                target="_blank" 
                className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-black hover:bg-[#d4af37] hover:border-[#d4af37] transition-all duration-500 rounded-xl"
              >
                {/* INI INSTAGRAM ASLI BRE */}
                <InstagramIcon size={22} />
              </a>
              <a 
                href="mailto:info@blackbladebarber.com" 
                className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-black hover:bg-[#d4af37] hover:border-[#d4af37] transition-all duration-500 rounded-xl"
              >
                <Mail size={22} />
              </a>
            </div>
          </motion.div>
          
          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[550px] w-full group"
          >
            <div className="absolute -inset-4 border border-[#d4af37]/20 pointer-events-none group-hover:border-[#d4af37]/40 transition-colors duration-700" />
            
            <div className="relative h-full w-full overflow-hidden border border-white/10 bg-[#111] p-3 shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.241328905386!2d106.80556207577517!3d-6.231885960416999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f143715d2a71%3A0xc3f345c225301886!2sJl.%20Senopati%2C%20Jakarta%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="grayscale invert contrast-[1.2] opacity-50 group-hover:opacity-80 transition-all duration-1000 ease-in-out"
              ></iframe>

              <div className="absolute bottom-8 right-8">
                <a 
                  href="https://maps.app.goo.gl/YourActualMapLink" 
                  target="_blank"
                  className="bg-[#d4af37] text-black text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 shadow-[0_10px_20px_rgba(212,175,55,0.3)] hover:bg-white transition-all duration-300"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
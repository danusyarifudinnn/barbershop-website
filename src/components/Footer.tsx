"use client";
import Link from "next/link";
import { Scissors, Phone, Mail, MapPin, Zap, ChevronRight } from "lucide-react";

// Komponen SVG Instagram Custom biar konsisten sama Section Location
const InstagramIcon = ({ size = 18 }: { size?: number }) => (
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

export default function Footer() {
  const categories = [
    { 
      title: "Navigation", 
      links: [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        { name: "About", href: "#about" },
        { name: "Gallery", href: "#gallery" },
        { name: "Pricing", href: "#pricing" }
      ] 
    },
    { 
      title: "Services", 
      links: [
        { name: "Signature Haircut", href: "#services" },
        { name: "Beard Sculpting", href: "#services" },
        { name: "Hot Towel Shave", href: "#services" },
        { name: "Hair Styling", href: "#services" }
      ] 
    }
  ];

  return (
    <footer className="bg-[#020202] border-t border-[#d4af37]/10 py-24 relative z-10 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group mb-8">
              <Scissors className="h-8 w-8 text-[#d4af37] transition-transform group-hover:rotate-45" />
              <span className="text-2xl font-serif italic font-black text-white tracking-tighter uppercase">
                BLACK<span className="text-[#d4af37]">BLADE</span>
              </span>
            </Link>
            <p className="text-white/40 font-medium text-[11px] leading-relaxed mb-10 tracking-[0.2em] uppercase">
              Precision Cuts. Timeless Style. The ultimate grooming experience for the modern gentleman in Jakarta.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/blackbladebarber" target="_blank" className="w-11 h-11 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-black hover:bg-[#d4af37] hover:border-[#d4af37] transition-all duration-500 rounded-lg">
                <InstagramIcon size={18} />
              </a>
              <a href="https://wa.me/628983908836" target="_blank" className="w-11 h-11 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-black hover:bg-[#d4af37] hover:border-[#d4af37] transition-all duration-500 rounded-lg">
                <Phone size={18} />
              </a>
              <a href="mailto:info@blackbladebarber.com" className="w-11 h-11 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-black hover:bg-[#d4af37] hover:border-[#d4af37] transition-all duration-500 rounded-lg">
                <Mail size={18} />
              </a>
            </div>
          </div>
          
          {/* Mapping Categories */}
          {categories.map((cat, i) => (
            <div key={i} className="lg:col-span-1">
              <h4 className="text-[10px] font-black text-[#d4af37] uppercase mb-8 tracking-[0.4em] flex items-center gap-2">
                <Zap size={10} fill="currentColor" /> {cat.title}
              </h4>
              <ul className="space-y-4">
                {cat.links.map((link, j) => (
                  <li key={j}>
                    <Link href={link.href} className="group flex items-center gap-2 text-[11px] text-white/50 hover:text-white transition-all tracking-[0.2em] uppercase">
                      <ChevronRight size={10} className="text-[#d4af37] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h4 className="text-[10px] font-black text-[#d4af37] uppercase mb-8 tracking-[0.4em] flex items-center gap-2">
              <Zap size={10} fill="currentColor" /> Connect
            </h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <MapPin size={18} className="text-[#d4af37] mt-1 shrink-0" />
                <p className="text-[11px] text-white/50 leading-relaxed uppercase tracking-[0.2em]">
                  Jl. Senopati No. 123,<br />
                  Kebayoran Baru, Jakarta Selatan
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-[#d4af37] shrink-0" />
                <p className="text-[11px] text-white/50 uppercase tracking-[0.2em]">+62 898 3908 836</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={18} className="text-[#d4af37] shrink-0" />
                <p className="text-[11px] text-white/50 uppercase tracking-[0.2em]">info@blackbladebarber.com</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] text-white/30 uppercase tracking-[0.3em]">
            © 2026 BlackBlade Barbershop. All rights reserved. Crafted for Excellence.
          </p>
          <div className="flex gap-10">
            <Link href="#" className="text-[9px] text-white/20 hover:text-[#d4af37] transition-all uppercase tracking-[0.3em]">Privacy Policy</Link>
            <Link href="#" className="text-[9px] text-white/20 hover:text-[#d4af37] transition-all uppercase tracking-[0.3em]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
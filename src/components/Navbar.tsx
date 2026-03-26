"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Scissors, Menu, X, Zap } from "lucide-react";

const links = [
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Pricing", href: "#pricing" },
  { name: "Location", href: "#location" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-[100] transition-all duration-500 px-6 py-6 ${
        isScrolled 
        ? "bg-black/80 backdrop-blur-xl border-b border-[#d4af37]/20 py-4" 
        : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group relative z-[110]">
          <div className="relative">
            <Scissors className="h-8 w-8 text-[#d4af37] transition-transform duration-700 group-hover:rotate-[360deg]" />
            <div className="absolute inset-0 bg-[#d4af37]/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-2xl font-serif italic font-black text-white tracking-tighter uppercase">
            BLACK<span className="text-[#d4af37]">BLADE</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-[10px] font-black uppercase tracking-[0.3em] text-white/70 hover:text-[#d4af37] transition-colors group"
            >
              {link.name}
              {/* Animated underline */}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          
          <Link
            href="https://wa.me/628983908836"
            target="_blank"
            className="group relative flex items-center gap-2 overflow-hidden border border-[#d4af37]/50 bg-[#d4af37]/10 px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#d4af37] transition-all hover:border-[#d4af37] hover:text-black"
          >
            {/* Slide Background effect */}
            <span className="absolute inset-0 translate-y-full bg-[#d4af37] transition-transform duration-300 group-hover:translate-y-0" />
            <span className="relative z-10 flex items-center gap-2">
              Book Now <Zap size={12} fill="currentColor" />
            </span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white relative z-[110]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overly */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-10 md:hidden overflow-hidden"
          >
            {/* Background Decor for Mobile Menu */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#d4af37]/10 blur-[100px] rounded-full" />
            
            {links.map((link, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                key={link.name}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif italic font-black uppercase tracking-[0.2em] text-white hover:text-[#d4af37] transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                href="https://wa.me/628983908836"
                target="_blank"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 border-2 border-[#d4af37] bg-[#d4af37] px-10 py-4 text-sm font-black uppercase tracking-[0.3em] text-black transition-all"
              >
                Book via WhatsApp
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
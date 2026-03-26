"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, Variants } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const RealisticRazor = ({ side }: { side: "left" | "right" }) => {
  return (
    <svg
      viewBox="10 -50 600 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] ${side === "right" ? "scale-x-[-1]" : ""}`}
    >
      <defs>
        <linearGradient id={`bladeGrad-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#d4d4d8" />
          <stop offset="100%" stopColor="#27272a" />
        </linearGradient>
        <linearGradient id={`handleGrad-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#52525b" />
          <stop offset="50%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>
      <g opacity="0.9">
        <path
          d="M320 180 L550 80 C570 72 585 95 570 115 L350 230 L320 180Z"
          fill={`url(#bladeGrad-${side})`}
        />
        <path d="M340 215 L545 105" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      </g>
      <path
        d="M80 550 C60 600 120 620 150 580 L330 200 C345 170 300 150 280 180 L80 550Z"
        fill={`url(#handleGrad-${side})`}
        stroke="#3f3f46"
        strokeWidth="0.5"
      />
      <circle cx="315" cy="195" r="9" fill="#a16207" stroke="#fbbf24" strokeWidth="1" />
    </svg>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax disesuaikan supaya pisaunya nggak kabur ke atas terlalu jauh
  const yParallax = useSpring(useTransform(scrollY, [0, 500], [0, -80]), {
    stiffness: 100,
    damping: 30,
  });

  return (
    <section
      ref={containerRef}
      className={`relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#020202] ${playfair.variable} ${inter.variable}`}
    >
      {/* BACKGROUND ATMOSPHERE */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_75%)]" />
      </div>

      {/* RAZOR VISUAL - Letaknya diturunkan ke top-[60%] supaya gagang kelihatan */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        <motion.div
          style={{ y: yParallax }}
          className="relative w-full max-w-[1400px] h-screen flex items-center justify-center opacity-[0.25]"
        >
          <div className="absolute left-[2%] md:left-[5%] top-[60%] -translate-y-1/2 w-[48%] rotate-[-25deg]">
            <RealisticRazor side="left" />
          </div>
          <div className="absolute right-[2%] md:right-[5%] top-[60%] -translate-y-1/2 w-[48%] rotate-[25deg]">
            <RealisticRazor side="right" />
          </div>
        </motion.div>
      </div>

      {/* CONTENT */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-30 flex flex-col items-center text-center px-6"
      >
        <motion.span variants={fadeUp} className="text-[#d4af37]/60 text-[10px] md:text-xs font-bold tracking-[1em] uppercase mb-10">
          Est. MMXXIV • Jakarta
        </motion.span>

        <motion.div variants={fadeUp} className="mb-10">
          <h1 className="font-heading text-white select-none leading-[0.85]">
            <span className="block text-[13vw] md:text-[9rem] lg:text-[11rem] font-black italic uppercase tracking-tighter">
              BLACK
              <span 
                className="not-italic font-thin ml-2"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(255,255,255,0.2)"
                }}
              >
                BLADE
              </span>
            </span>

            <div className="flex items-center justify-center gap-6 mt-8">
              <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-[#d4af37]/40" />
              <span className="text-2xl md:text-5xl lg:text-6xl font-light tracking-[0.4em] uppercase text-[#d4af37]">
                Barbershop
              </span>
              <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-[#d4af37]/40" />
            </div>
          </h1>
        </motion.div>

        <motion.p variants={fadeUp} className="mb-16 max-w-lg text-white/30 text-xs md:text-base tracking-[0.3em] uppercase leading-relaxed font-light">
          Crafting <span className="text-white/70 font-bold">confidence</span> through <br /> 
          <span className="italic">Superior Precision & Style.</span>
        </motion.p>

        {/* LUXURY REDESIGNED BUTTON */}
        <motion.div variants={fadeUp}>
          <a
            href="https://wa.me/628983908836"
            className="group relative inline-flex flex-col items-center outline-none"
          >
            {/* Button Body with Shine & Liquid Effect */}
            <div className="
              relative px-5 py-5 md:px12 md:py-6 
              bg-[#d4af37] overflow-hidden transition-all duration-500
              shadow-[0_15px_45px_rgba(212,175,55,0.15)]
              group-hover:shadow-[0_25px_70px_rgba(212,175,55,0.35)]
              group-hover:scale-[1.03]
              group-active:scale-[0.97]
            ">
              {/* Fill-up Background Animation */}
              <span className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-600 ease-[0.16,1,0.3,1]" />
              
              {/* Button Text */}
              <span className="
                relative z-10 text-black font-black uppercase 
                tracking-[0.6em] text-[11px] md:text-sm 
                group-hover:text-black transition-colors duration-300
              ">
                Secure Your Throne
              </span>
            </div>
            
            {/* Availability Badge */}
            <div className="mt-8 flex items-center justify-center gap-4 opacity-40 group-hover:opacity-100 transition-all duration-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4af37]"></span>
              </span>
              <span className="text-[10px] text-white uppercase tracking-[0.5em] font-bold">Available Today</span>
            </div>
          </a>
        </motion.div>
      </motion.div>

      {/* FOOTER ACCENT */}
      <div className="absolute bottom-10 left-10 hidden xl:block opacity-20">
        <p className="[writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.8em] text-white font-bold rotate-180">
          Heritage Precision
        </p>
      </div>
    </section>
  );
}
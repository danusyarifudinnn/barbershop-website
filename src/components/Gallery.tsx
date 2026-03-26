"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const allItems = [
  { 
    id: 1, 
    src: "https://images.unsplash.com/photo-1680503871668-54de4e3bebae?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuJTIwZnJlbmNoJTIwY3JvcCUyMGhhaXJ8ZW58MHx8MHx8fDA%3D", // French Crop
    title: "French Crop", 
    desc: "Textured top with high skin fade",
    size: "large" 
  },
  { 
    id: 2, 
    src: "https://images.unsplash.com/photo-1682954718462-1789b89ca643?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hbiUyMGJ1enolMjBjdXQlMjBoYWlyfGVufDB8fDB8fHww", // Buzz Cut
    title: "Buzz Cut", 
    desc: "Uniform precision for low maintenance",
    size: "small" 
  },
  { 
    id: 3, 
    src: "https://images.unsplash.com/photo-1700585560130-84a0a58e420f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuJTIwbW9kZXJuJTIwbXVsbGV0JTIwaGFpcnxlbnwwfHwwfHx8MA%3D%3D", // Modern Mullet
    title: "Modern Mullet", 
    desc: "The comeback of the century",
    size: "small" 
  },
  { 
    id: 4, 
    src: "https://images.unsplash.com/photo-1653300415221-66bf45b795ea?w=900&auto=format&fit=crop&q=60", // Middle Part
    title: "Middle Part", 
    desc: "Vintage aesthetic, modern touch",
    size: "small" 
  },
  { 
    id: 5, 
    src: "https://images.unsplash.com/photo-1643979192051-24ffc72aa78b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1hbiUyMHR3byUyMGJsb2NrJTIwaGFpcnxlbnwwfHwwfHx8MA%3D%3D", // Two Block
    title: "Two Block", 
    desc: "Clean layered look with side taper",
    size: "large" 
  },
  { 
    id: 6, 
    src: "https://images.unsplash.com/photo-1762914395007-03ca29612b9f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuJTIwc2xpY2slMjBiYWNrJTIwaGFpcnxlbnwwfHwwfHx8MA%3D%3D", // Slick Back
    title: "Slick Back", 
    desc: "Sharp grooming for the board room",
    size: "small" 
  },
  { 
    id: 7, 
    src: "https://images.unsplash.com/photo-1625929649117-ccfa98de5c89?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuJTIwc2xpY2slMjBiYWNrJTIwaGFpcnxlbnwwfHwwfHx8MA%3D%3D", // Man Bun
    title: "Man Bun", 
    desc: "Top knot for the creative spirit",
    size: "small" 
  },
  { 
    id: 8, 
    src: "https://images.unsplash.com/photo-1653848067570-ccc640e5b3cc?w=900&auto=format&fit=crop&q=60", // Side Part
    title: "Side Part", 
    desc: "Classic gentleman's choice",
    size: "small" 
  },
];

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);

  // Tampilkan 6 dulu, kalau diklik baru semua
  const displayedItems = showAll ? allItems : allItems.slice(0, 6);

  return (
    <section id="gallery" className="py-32 bg-[#020202] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#d4af37] text-[10px] md:text-xs font-bold tracking-[0.8em] uppercase mb-4 block">
              The Catalog
            </span>
            <h3 className="text-4xl md:text-6xl font-serif italic text-white tracking-tight leading-none uppercase">
              Master <span className="text-[#d4af37]">Craftsmanship</span>
            </h3>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true }}
            className="max-w-xs text-[10px] md:text-xs text-white font-light tracking-[0.3em] leading-relaxed uppercase"
          >
            Find your identity. Choose your silhouette. Experience the transformation.
          </motion.p>
        </div>

        {/* MASONRY GRID */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 transition-all duration-700">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative group overflow-hidden border border-white/5 bg-zinc-900 break-inside-avoid"
              >
                {/* IMAGE WRAPPER */}
                <div className={`relative w-full ${item.size === 'large' ? 'aspect-[3/4.5]' : 'aspect-square'}`}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-all duration-1000 ease-out 
                               grayscale group-hover:grayscale-0 
                               scale-110 group-hover:scale-100 
                               brightness-[0.4] group-hover:brightness-100"
                  />
                </div>

                {/* BORDER OVERLAY (Shrinking Frame) */}
                <div className="absolute inset-0 border-[0px] group-hover:border-[20px] border-black/80 transition-all duration-700 pointer-events-none z-10" />
                <div className="absolute inset-5 border border-[#d4af37]/0 group-hover:border-[#d4af37]/40 transition-all duration-1000 pointer-events-none z-20" />

                {/* CONTENT INFO */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 z-30 pointer-events-none">
                  <div className="translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <span className="text-[#d4af37] text-[9px] font-bold tracking-[0.5em] uppercase mb-2 block">
                      Style Guide • 0{item.id}
                    </span>
                    <h4 className="text-xl font-serif italic text-white mb-2 uppercase">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-4">
                      {item.desc}
                    </p>
                    <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-[#d4af37] via-[#d4af37]/50 to-transparent transition-all duration-1000 delay-200" />
                  </div>
                </div>

                {/* SHADOW FADE */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-700" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* TOGGLE BUTTON */}
        {!showAll && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-24 flex justify-center"
          >
            <button 
              onClick={() => setShowAll(true)}
              className="group relative px-16 py-6 border border-[#d4af37]/30 overflow-hidden"
            >
              <span className="relative z-10 text-[10px] text-white tracking-[0.6em] uppercase transition-colors duration-500 group-hover:text-black font-black">
                Explore All Works
              </span>
              <div className="absolute inset-0 bg-[#d4af37] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.22, 1, 0.36, 1]" />
            </button>
          </motion.div>
        )}
      </div>

      <div className="absolute left-[-10%] bottom-[10%] w-[40%] aspect-square rounded-full bg-[#d4af37]/[0.02] blur-[150px] pointer-events-none" />
    </section>
  );
}
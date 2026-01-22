'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse tracking for the "Artistic Viewport"
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Parallax for the tech elements on scroll
  const yParallax = useTransform(scrollY, [0, 1000], [0, -150]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center px-6 relative bg-[#050505] overflow-hidden"
    >
      {/* --- BACKGROUND ARCHITECTURE --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* The Dotted Grid */}
        <div 
          className="absolute inset-0 opacity-[0.12]" 
          style={{ 
            backgroundImage: `radial-gradient(circle, #444 1px, transparent 1px)`, 
            backgroundSize: '48px 48px' 
          }}
        />

        {/* The Scanning Line */}
        <motion.div 
          animate={{ y: ['0vh', '100vh'] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-700 to-transparent opacity-30"
        />

        {/* Floating Technical Frame (Follows Mouse) */}
        <motion.div 
          animate={{ 
            x: mousePos.x / 20, 
            y: mousePos.y / 20 
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 150 }}
          className="absolute top-1/4 left-1/3 w-[400px] h-[300px] border border-zinc-800/40 rounded-sm"
        >
          <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-zinc-500" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-zinc-500" />
        </motion.div>

        {/* Coordinates Element */}
        <motion.div 
          style={{ y: yParallax }}
          className="absolute top-40 right-[10%] hidden lg:block"
        >
          <div className="flex flex-col gap-3">
            <div className="flex gap-4 items-center">
              <span className="text-[9px] text-zinc-600 font-mono tracking-[0.3em] uppercase">Status: Live_Rendering</span>
              <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
            </div>
            <div className="h-px w-24 bg-zinc-900" />
            <p className="text-[9px] text-zinc-700 font-mono leading-relaxed uppercase">
              Lat: 51.5074 N<br/>Lon: 0.1278 W
            </p>
          </div>
        </motion.div>
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start"
        >
          <div className="flex items-center gap-4 mb-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              className="h-px bg-zinc-500" 
            />
            <span className="text-zinc-500 text-[10px] tracking-[0.5em] uppercase font-light">
              Frontend Developer & UI/UX Designer
            </span>
          </div>

          <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-light tracking-tighter leading-[0.85] mb-12">
            <span className="block text-zinc-100 italic">Where Art</span>
            <span className="block text-zinc-600 relative ml-12 md:ml-32">
              meets <span className="text-white">Precision.</span>
            </span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-start md:items-end gap-16 w-full mt-4">
            <p className="text-lg md:text-xl text-zinc-400 max-w-md leading-relaxed font-light italic">
              Building digital experiences through a lens of minimalism and high-performance engineering.
            </p>
            
            <div className="flex gap-10 items-center">
              <motion.button 
                whileHover={{ gap: '2.5rem' }}
                className="flex items-center gap-6 text-white group transition-all"
              >
                <span className="text-xs tracking-[0.4em] uppercase font-medium">Explore Archive</span>
                <div className="h-px w-16 bg-zinc-700 group-hover:w-24 group-hover:bg-white transition-all duration-500" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Film Grain Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="h-16 w-px bg-gradient-to-b from-zinc-800 to-transparent" />
      </div>
    </section>
  );
}
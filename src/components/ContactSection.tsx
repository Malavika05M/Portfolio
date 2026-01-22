'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

const connections = [
  { name: 'GitHub', icon: FaGithub, link: 'https://github.com/Malavika05M', label: 'Source_Code' },
  { name: 'Twitter', icon: FaTwitter, link: 'https://x.com/Malavik74764044', label: 'Social_Feed' },
  { name: 'LinkedIn', icon: FaLinkedinIn, link: 'https://www.linkedin.com/in/malavika-m05/', label: 'Professional_Graph' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6 bg-[#050505] text-white relative overflow-hidden">
      {/* Background Continuity */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.08]" 
          style={{ 
            backgroundImage: `radial-gradient(circle, #444 1px, transparent 1px)`, 
            backgroundSize: '48px 48px' 
          }}
        />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center space-y-16">
          
          {/* Section Header */}
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-zinc-600 text-[10px] tracking-[0.5em] uppercase font-mono"
            >
              / Final_Protocol
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-8xl font-light tracking-tighter italic"
            >
              Reach <span className="text-zinc-500">Out.</span>
            </motion.h2>
          </div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-900 border border-zinc-900 w-full max-w-4xl">
            {connections.map((item, idx) => (
              <motion.a
                key={item.name}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-[#050505] p-12 flex flex-col items-center gap-6 hover:bg-zinc-950 transition-all duration-500"
              >
                {/* Corner Accents */}
                <div className="absolute top-4 right-4 text-[8px] text-zinc-800 font-mono group-hover:text-zinc-500 transition-colors">
                  0{idx + 1}
                </div>
                
                <item.icon className="text-3xl text-zinc-600 group-hover:text-white group-hover:scale-110 transition-all duration-500" />
                
                <div className="space-y-1">
                  <h4 className="text-sm tracking-[0.2em] uppercase text-zinc-200">{item.name}</h4>
                  <p className="text-[10px] tracking-widest text-zinc-600 font-mono uppercase group-hover:text-zinc-400">
                    {item.label}
                  </p>
                </div>

                {/* Hover line effect */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-white group-hover:w-full transition-all duration-700" />
              </motion.a>
            ))}
          </div>

          {/* Direct Contact */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-12 flex flex-col items-center gap-6"
          >
            <p className="text-zinc-500 text-xs tracking-widest uppercase">Or drop a direct line</p>
            <a 
              href="mailto:malavikamanju4@gmail.com" 
              className="text-xl md:text-3xl font-light tracking-tight text-zinc-300 hover:text-white transition-colors border-b border-zinc-800 pb-2"
            >
              malavikamanju4@gmail.com
            </a>
          </motion.div>

          {/* Footer Info */}
          <footer className="w-full pt-20 flex flex-col md:flex-row justify-between items-center border-t border-zinc-900 gap-8">
            <div className="text-[10px] text-zinc-500 tracking-[0.3em] uppercase font-mono">
              Made by Malavika.M 
            </div>
            <div className="flex gap-8">
              <span className="text-[10px] text-zinc-500 tracking-[0.3em] uppercase font-mono">
                Built_with_Next.js
              </span>
              <span className="text-[10px] text-zinc-500 tracking-[0.3em] uppercase font-mono">
                © 2026
              </span>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
'use client';

import { motion } from 'framer-motion';
import { FaPaintBrush, FaCode, FaLightbulb } from 'react-icons/fa';

const skills = [
  { name: 'Next.js Architecture', level: 'Senior' },
  { name: 'Visual Interface Design', level: 'Expert' },
  { name: 'TypeScript Systems', level: 'Pro' },
  { name: 'GLSL / Shaders', level: 'Advanced' },
  { name: 'Creative Direction', level: 'Lead' },
  { name: 'AI Engineering', level: 'Specialist' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 bg-[#050505] text-white overflow-hidden relative">
      
      {/* --- CONTINUITY BACKGROUND (Matches Hero) --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.12]" 
          style={{ 
            backgroundImage: `radial-gradient(circle, #444 1px, transparent 1px)`, 
            backgroundSize: '48px 48px' 
          }}
        />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT COLUMN: The Artistic Visual */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full max-w-md mx-auto group"
            >
              {/* Spinning technical borders */}
              <div className="absolute -inset-4 border border-zinc-800/40 rounded-full animate-[spin_30s_linear_infinite] pointer-events-none" />
              <div className="absolute -inset-8 border border-zinc-900/30 rounded-full animate-[spin_50s_linear_infinite_reverse] pointer-events-none" />
              
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 shadow-2xl transition-transform duration-700 group-hover:scale-[0.98]">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,_#18181b,_#09090b)]">
                   <div className="text-center opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                      <span className="text-sm tracking-[0.5em] uppercase text-zinc-500 mb-4 block">Est. 2024</span>
                      <div className="h-20 w-[1px] bg-gradient-to-b from-transparent via-zinc-600 to-transparent mx-auto" />
                   </div>
                </div>
                <div className="absolute bottom-8 left-8 z-20">
                  <p className="text-xs tracking-[0.3em] uppercase text-zinc-500 mb-1">Based in</p>
                  <p className="text-lg font-light tracking-wide italic text-zinc-200">Global / Remote</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: The Narrative */}
          <div className="lg:col-span-7 space-y-12">
            <header className="space-y-4">
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-zinc-600 text-xs tracking-[0.4em] uppercase block"
              >
                / Philosophy
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1 }}
                className="text-5xl md:text-7xl font-light tracking-tighter italic leading-tight"
              >
                Crafting <span className="text-zinc-500">Digital</span> Poetry.
              </motion.h2>
            </header>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-zinc-400 text-xl leading-relaxed font-light max-w-2xl"
            >
              I bridge the gap between rigorous engineering and expressive design. My approach 
              is rooted in the belief that software should feel as natural as a physical object.
            </motion.p>

            {/* Icon Grid: The Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-zinc-900 mt-12">
              {[
                { icon: FaPaintBrush, title: "Aesthetics", desc: "Pixel perfect" },
                { icon: FaCode, title: "Precision", desc: "Performant logic" },
                { icon: FaLightbulb, title: "Concept", desc: "Fresh ideas" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + (idx * 0.1) }}
                  className="p-8 border-b border-r border-zinc-900 hover:bg-zinc-950 transition-colors group relative overflow-hidden"
                >
                  <item.icon className="text-zinc-600 mb-4 group-hover:text-white transition-colors relative z-10" />
                  <h4 className="text-sm uppercase tracking-widest text-zinc-200 mb-1 relative z-10">{item.title}</h4>
                  <p className="text-xs text-zinc-600 uppercase tracking-tighter relative z-10">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Skills: Professional Tags */}
            <div className="pt-8">
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-zinc-600 mb-6 font-mono">Technical_Competencies</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.05) }}
                    className="px-5 py-2 rounded-full border border-zinc-800 text-[13px] font-light text-zinc-400 hover:border-zinc-500 hover:text-white transition-all duration-300"
                  >
                    <span className="mr-2 text-zinc-700">/</span> {skill.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
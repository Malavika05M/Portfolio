'use client';

import { useEffect, useState } from 'react';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-playfair'
});

export default function WelcomeAnimation() {
  const [isMounted, setIsMounted] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [text, setText] = useState('');
  const fullText = "Hello.";
  const typingSpeed = 100;

  useEffect(() => {
    if (text.length < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length + 1));
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else {
      const fadeTimeout = setTimeout(() => setIsFading(true), 3000);
      const unmountTimeout = setTimeout(() => setIsMounted(false), 5000);
      return () => {
        clearTimeout(fadeTimeout);
        clearTimeout(unmountTimeout);
      };
    }
  }, [text]);

  if (!isMounted) return null;

  return (
    <div 
      className={`
        fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a] 
        transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isFading ? 'opacity-0 scale-[1.02] blur-sm' : 'opacity-100 scale-100'}
        ${playfair.variable} font-playfair
      `}
    >
      <div className="text-center">
        <h1 
          className={`
            italic text-7xl md:text-9xl font-light tracking-tight
            bg-gradient-to-b from-white via-zinc-200 to-zinc-500 
            bg-clip-text text-transparent
            transition-all duration-700
          `}
        >
          {text}
          <span className="ml-1 inline-block w-[2px] h-[0.8em] bg-zinc-400 animate-pulse align-middle" />
        </h1>
        
        <div className={`
          mt-8 flex flex-col items-center gap-2 transition-opacity duration-1000 delay-500
          ${text.length === fullText.length ? 'opacity-100' : 'opacity-0'}
        `}>
          <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 font-sans">
            Initializing...
          </p>
          {/* Minimalist loading line */}
          <div className="h-[1px] w-12 bg-zinc-800 overflow-hidden">
            <div className="h-full bg-zinc-400 animate-loading-bar" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-loading-bar {
          animation: loading-bar 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { ProjectFinder } from './ProjectFinder';

export function Hero() {
  const [isFinderOpen, setIsFinderOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Abstract Tech Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 theme-bg" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, var(--color-brand) 1px, transparent 1px), radial-gradient(circle at 100% 100%, var(--color-accent) 1px, transparent 1px)`,
            backgroundSize: '40px 40px, 60px 60px',
            backgroundPosition: '0 0, 20px 20px'
          }}
        />
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/20 rounded-full blur-[100px] mix-blend-screen" style={{ backgroundColor: 'var(--color-brand)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-[80px] mix-blend-screen" style={{ backgroundColor: 'var(--color-accent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border theme-border mb-6">
            <span className="w-2 h-2 rounded-full theme-bg-brand animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase theme-text-muted">Digital Solutions</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="block theme-text">SMART SOLUTIONS.</span>
            <span className="block theme-text-accent">REAL GROWTH.</span>
          </h1>
          
          <p className="text-lg md:text-xl theme-text-muted max-w-2xl mb-4 leading-relaxed">
            K-9 Tech is the digital solutions division of K-9, built to help small and growing businesses attract more customers, save time, and operate smarter. We combine modern websites, digital growth, AI ads, and automation to <span className="theme-text-brand font-medium">solve real business problems with results that matter.</span>
          </p>

          <p className="text-base md:text-lg theme-text-muted max-w-2xl mb-8 leading-relaxed">
            <span className="theme-text font-semibold">K-9</span> is the AI creator behind the studio—producing cinematic AI videos, competition films, and visual storytelling.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-lg text-white theme-bg-brand hover:opacity-90 transition-all shadow-[0_0_20px_var(--color-brand-glow)]"
            >
              Get Started <ChevronRight className="ml-2 w-5 h-5" />
            </a>
            <a 
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-lg border theme-border theme-text hover:bg-white/5 transition-all"
            >
              Our Services
            </a>
          </div>
        </motion.div>

        {/* Mascot Image Wrapper */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center items-center lg:justify-end mt-8 lg:mt-0"
        >
          {/* Decorative Circle Behind Mascot */}
          <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full border border-dashed theme-border animate-[spin_60s_linear_infinite]" />
          <div className="absolute w-[240px] h-[240px] md:w-[350px] md:h-[350px] lg:w-[420px] lg:h-[420px] rounded-full border theme-border opacity-50" />
          
          <button
            type="button"
            onClick={() => setIsFinderOpen(true)}
            className="group relative z-10 flex aspect-[4/5] w-full max-w-[260px] cursor-pointer items-center justify-center rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] md:max-w-[380px] lg:max-w-[480px]"
            aria-label="Tap the K-9 mascot to open the Smart Project Finder"
            aria-haspopup="dialog"
          >
            <img 
              src="/mascot.png" 
              alt="K-9 Robotic Mascot" 
              className="z-10 h-full w-full scale-110 object-contain drop-shadow-[0_0_25px_var(--color-brand-glow)] transition-transform duration-300 group-hover:scale-[1.14] md:scale-125 md:group-hover:scale-[1.29]"
              onError={(e) => {
                // Fallback rendering if user hasn't uploaded mascot.png
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            
            {/* Fallback Box shown until user uploads mascot.png */}
            <div className="hidden flex-col items-center justify-center text-center p-6 border border-dashed theme-border rounded-xl backdrop-blur-sm z-0">
              <span className="theme-text-brand mb-2 text-sm font-bold">Upload Mascot Image</span>
              <p className="text-xs theme-text-muted">Place extracted robot dog as <code>public/mascot.png</code></p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setIsFinderOpen(true)}
            className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#00a8ff]/30 bg-[#040813]/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#74d3ff] backdrop-blur-md transition hover:border-[#74d3ff] hover:bg-[#071426] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#74d3ff] sm:bottom-6"
          >
            Tap the dog · Find your project
          </button>
        </motion.div>
      </div>

      <ProjectFinder isOpen={isFinderOpen} onClose={() => setIsFinderOpen(false)} />
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export function Hero() {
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
          
          <p className="text-lg md:text-xl theme-text-muted max-w-2xl mb-8 leading-relaxed">
            K-9 is a digital solutions business built to help small and growing businesses attract more customers, save time, and operate smarter. We combine modern websites, AI automation, and powerful branding to <span className="theme-text-brand font-medium">solve real business problems with results that matter.</span>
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
          
          <div className="relative z-10 w-full max-w-[260px] md:max-w-[380px] lg:max-w-[480px] aspect-[4/5] flex items-center justify-center">
            <img 
              src="/mascot.png" 
              alt="K-9 Robotic Mascot" 
              className="w-full h-full object-contain drop-shadow-[0_0_25px_var(--color-brand-glow)] z-10 scale-110 md:scale-125"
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}

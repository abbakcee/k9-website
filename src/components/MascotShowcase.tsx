import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const mascotForms = [
  {
    name: '2D Illustrated',
    src: '/mascot-styles/2d-illustrated.webp',
    alt: 'K-9 mascot in 2D illustrated animation style',
  },
  {
    name: '3D Stylized',
    src: '/mascot-styles/3d-stylized.webp',
    alt: 'K-9 mascot in 3D stylized animation style',
  },
  {
    name: 'LEGO Brick',
    src: '/mascot-styles/lego-brick.webp',
    alt: 'K-9 mascot in LEGO brick animation style',
  },
  {
    name: 'Pixel Art',
    src: '/mascot-styles/pixel-art.webp',
    alt: 'K-9 mascot in pixel art animation style',
  },
];

export function MascotShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % mascotForms.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentForm = mascotForms[activeIndex];

  return (
    <section
      id="mascot"
      aria-label="Meet the K-9 Mascot"
      className="py-16 theme-bg relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border theme-border p-8 sm:p-10 lg:p-12"
          style={{ backgroundColor: 'var(--card-bg)' }}
        >
          <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] gap-10 items-center">
            {/* Description (Option A) */}
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border theme-border mb-5">
                <span className="w-2 h-2 rounded-full theme-bg-brand animate-pulse" />
                <span className="text-xs font-semibold tracking-wider uppercase theme-text-muted">
                  The K-9 Mascot
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold theme-text mb-4">
                Your guide—built to fit any world.
              </h2>

              <p className="text-base sm:text-lg theme-text-muted leading-relaxed max-w-2xl">
                K-9 is more than a mascot—he&apos;s your guide through the site and a visual
                chameleon across our productions. Whenever we craft an AI video or brand
                campaign, K-9 can warp into the exact animation style of that project—whether
                2D illustration, 3D, pixel art, or brick—making cameo appearances that match
                any creative direction.
              </p>

              {/* Style selector pills */}
              <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Example mascot styles">
                {mascotForms.map((form, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={form.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] ${
                        isActive
                          ? 'theme-bg-brand text-white border-transparent shadow-[0_0_14px_var(--color-brand-glow)]'
                          : 'theme-border theme-text-muted hover:theme-text'
                      }`}
                    >
                      {form.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mini Slideshow */}
            <div
              className="flex flex-col items-center"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative w-full max-w-[260px] aspect-[4/5] flex items-center justify-center rounded-2xl border theme-border bg-black/15 p-4 overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-10 rounded-full opacity-20 blur-2xl"
                  style={{ backgroundColor: 'var(--color-brand)' }}
                />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentForm.src}
                    src={currentForm.src}
                    alt={currentForm.alt}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="relative z-10 h-full w-full object-contain drop-shadow-[0_0_18px_var(--color-brand-glow)]"
                  />
                </AnimatePresence>
              </div>
              <p className="mt-3 text-xs text-center theme-text-muted">
                Example style warps — K-9 adapts to whatever style your project calls for.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

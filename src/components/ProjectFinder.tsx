import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, ChevronRight, Film, Palette, RotateCcw, X } from 'lucide-react';

type Recommendation = {
  id: string;
  question: string;
  service: string;
  summary: string;
  icon: typeof Bot;
};

const recommendations: Recommendation[] = [
  {
    id: 'customers',
    question: 'Attract more customers',
    service: 'A conversion-focused website',
    summary: 'A fast, polished website can explain your offer clearly and turn more visitors into enquiries.',
    icon: ChevronRight,
  },
  {
    id: 'time',
    question: 'Save time on daily tasks',
    service: 'AI integration and automation',
    summary: 'An AI assistant or custom workflow can handle repetitive enquiries, follow-ups and organisation.',
    icon: Bot,
  },
  {
    id: 'brand',
    question: 'Make my brand stand out',
    service: 'Brand identity and design',
    summary: 'A stronger visual identity, logo and campaign system can make your business easier to recognise and trust.',
    icon: Palette,
  },
  {
    id: 'campaign',
    question: 'Launch a product or campaign',
    service: 'AI advert production',
    summary: 'A cinematic short-form advert can turn your product idea into attention-grabbing campaign content.',
    icon: Film,
  },
];

interface ProjectFinderProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectFinder({ isOpen, onClose }: ProjectFinderProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const recommendation = recommendations.find((item) => item.id === selectedId) ?? null;

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const closeFinder = () => {
    onClose();
    window.setTimeout(() => setSelectedId(null), 250);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#030711]/85 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-finder-title"
          onClick={closeFinder}
        >
          <motion.div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.55)] sm:p-9"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--color-brand-glow)] blur-3xl" />
            <button
              type="button"
              onClick={closeFinder}
              autoFocus
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border theme-border theme-text transition hover:border-[var(--color-brand)]"
              aria-label="Close project finder"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] theme-text-brand">
                K-9 Smart Project Finder
              </p>

              {recommendation ? (
                <div className="mt-6">
                  <p className="text-sm font-medium uppercase tracking-[0.16em] theme-text-muted">
                    K-9 recommends
                  </p>
                  <h2 id="project-finder-title" className="mt-3 text-3xl font-bold theme-text sm:text-4xl">
                    {recommendation.service}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed theme-text-muted">{recommendation.summary}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="#contact"
                      onClick={closeFinder}
                      className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white theme-bg-brand transition hover:-translate-y-0.5"
                    >
                      Discuss this project
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 font-semibold theme-border theme-text transition hover:border-[var(--color-brand)]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Choose again
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <h2 id="project-finder-title" className="pr-10 text-3xl font-bold theme-text sm:text-4xl">
                    What would help your business most?
                  </h2>
                  <p className="mt-3 theme-text-muted">Choose one goal and K-9 will suggest a strong starting point.</p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {recommendations.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          className="group flex items-center gap-4 rounded-2xl border p-4 text-left theme-border transition hover:-translate-y-0.5 hover:border-[var(--color-brand)]"
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-brand-glow)] theme-text-brand">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-semibold theme-text">{item.question}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

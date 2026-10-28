import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface SignalScanProps {
  scanKey: number;
}

export function SignalScan({ scanKey }: SignalScanProps) {
  const reduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (scanKey === 0) return;
    setIsVisible(true);
    const timeoutId = window.setTimeout(() => setIsVisible(false), reduceMotion ? 100 : 1450);
    return () => window.clearTimeout(timeoutId);
  }, [reduceMotion, scanKey]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key={scanKey}
          className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-brand)] to-transparent shadow-[0_0_28px_var(--color-brand-glow)]"
            initial={{ top: '-5%' }}
            animate={{ top: '105%' }}
            transition={{ duration: reduceMotion ? 0.01 : 1.35, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-[var(--color-brand-glow)] to-transparent opacity-20"
            initial={{ top: '-12%' }}
            animate={{ top: '100%' }}
            transition={{ duration: reduceMotion ? 0.01 : 1.35, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 rounded-full border border-[var(--border-color)] bg-[var(--nav-bg)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-brand)] backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 1.04] }}
            transition={{ duration: reduceMotion ? 0.01 : 1.35, times: [0, 0.2, 0.72, 1] }}
          >
            K-9 signal scan
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

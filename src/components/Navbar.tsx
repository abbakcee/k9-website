import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cycleTheme: () => void;
  onSignalScan: () => void;
  themeName: string;
}

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar({ cycleTheme, onSignalScan, themeName }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cancelHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const startHold = () => {
    cancelHold();
    holdTimerRef.current = window.setTimeout(() => {
      onSignalScan();
      holdTimerRef.current = null;
    }, 650);
  };

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
      style={{ backgroundColor: isScrolled ? 'var(--nav-bg)' : 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <button
            type="button"
            className="group flex select-none items-center rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
            onDoubleClick={cycleTheme}
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              if (event.shiftKey) onSignalScan();
              else cycleTheme();
            }}
            title="Double tap to change theme · Hold to scan"
            aria-label={`K-9 logo. Current theme: ${themeName}. Double tap to change theme or press and hold to activate signal scan.`}
          >
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold tracking-tight theme-text">
                K<span className="theme-text-brand">-</span>9
              </span>
              <span className="mt-2 hidden text-xs uppercase tracking-widest opacity-0 transition-opacity theme-text-muted group-hover:opacity-100 sm:block">
                Double-tap · Hold to scan
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium theme-text-muted hover:theme-text transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white theme-bg-brand hover:opacity-90 transition-opacity shadow-[0_0_15px_var(--color-brand-glow)]"
            >
              Get Started
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
              className="p-2 rounded-md theme-text-muted hover:theme-text focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden backdrop-blur-lg"
            style={{ backgroundColor: 'var(--nav-bg)' }}
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-4 text-base font-medium theme-text-muted hover:theme-text hover:bg-black/5 rounded-md"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

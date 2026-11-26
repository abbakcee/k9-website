import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MascotShowcase } from './components/MascotShowcase';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SignalScan } from './components/SignalScan';

type Theme = 'default' | 'light' | 'signal';

const themes: Theme[] = ['default', 'light', 'signal'];
const themeNames: Record<Theme, string> = {
  default: 'Midnight Blue',
  light: 'Clean Light',
  signal: 'Signal Orange',
};

export default function App() {
  const [theme, setTheme] = useState<Theme>('default');
  const [themeNotice, setThemeNotice] = useState<string | null>(null);
  const [scanKey, setScanKey] = useState(0);

  const cycleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
      setThemeNotice(`${themeNames[nextTheme]} mode`);
      return nextTheme;
    });
  };

  const triggerSignalScan = () => {
    setScanKey((current) => current + 1);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!themeNotice) return;
    const timeoutId = window.setTimeout(() => setThemeNotice(null), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [themeNotice]);

  return (
    <div className="min-h-screen no-scrollbar font-sans">
      <Navbar
        cycleTheme={cycleTheme}
        onSignalScan={triggerSignalScan}
        themeName={themeNames[theme]}
      />
      <main>
        <Hero />
        <MascotShowcase />
        <Services />
        <Process />
        <Portfolio />
        <Testimonials />
        <Contact />
        <Newsletter />
      </main>
      <FloatingWhatsApp />
      <Footer />
      <SignalScan scanKey={scanKey} />
      <div
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[210] -translate-x-1/2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] shadow-xl backdrop-blur-xl transition-all duration-300 theme-border theme-text ${
          themeNotice ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
        role="status"
        aria-live="polite"
      >
        {themeNotice ?? 'Theme changed'}
      </div>
    </div>
  );
}

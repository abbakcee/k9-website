import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Instagram } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 theme-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-text">GET STARTED</h2>
          <div className="w-24 h-1 theme-bg-brand mx-auto mb-8 rounded-full shadow-[0_0_10px_var(--color-brand-glow)]" />
          <p className="text-lg theme-text-muted">
            Let's build your smarter future. Tap below to connect with us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.a
            href="https://wa.me/2347069931000"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center p-8 rounded-2xl border theme-border hover:theme-border theme-text hover:-translate-y-2 transition-all group"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <div className="w-16 h-16 rounded-full theme-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 theme-text-brand" />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="theme-text-muted">+234 706 993 1000</p>
          </motion.a>

          <motion.a
            href="mailto:kninesupport@gmail.com"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center p-8 rounded-2xl border theme-border hover:theme-border theme-text hover:-translate-y-2 transition-all group"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <div className="w-16 h-16 rounded-full theme-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 theme-text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="theme-text-muted">kninesupport@gmail.com</p>
          </motion.a>

          <motion.a
            href="https://instagram.com/k_9tech"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center p-8 rounded-2xl border theme-border hover:theme-border theme-text hover:-translate-y-2 transition-all group"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <div className="w-16 h-16 rounded-full theme-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Instagram className="w-8 h-8 theme-text-brand" />
            </div>
            <h3 className="text-xl font-bold mb-2">Instagram</h3>
            <p className="theme-text-muted">@k_9tech</p>
          </motion.a>
        </div>
      </div>
    </section>
  );
}

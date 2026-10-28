import React, { type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Instagram, Mail, MessageCircle } from 'lucide-react';

export function Contact() {
  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      'Hi K-9, I would like to discuss a project.',
      '',
      `Name: ${formData.get('name')}`,
      `Business: ${formData.get('business')}`,
      `Service: ${formData.get('service')}`,
      `Budget: ${formData.get('budget')}`,
      '',
      `Project details: ${formData.get('details')}`,
    ].join('\n');

    window.open(
      `https://wa.me/2347069931000?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <section id="contact" className="relative py-24 theme-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-text">GET STARTED</h2>
          <div className="w-24 h-1 theme-bg-brand mx-auto mb-8 rounded-full shadow-[0_0_10px_var(--color-brand-glow)]" />
          <p className="text-lg theme-text-muted">
            Tell us what you want to create and we will help shape the smartest way forward.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border p-7 theme-border sm:p-9"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] theme-text-brand">
              Prefer a direct conversation?
            </p>
            <h3 className="mt-4 text-2xl font-bold theme-text">Connect with K-9</h3>
            <p className="mt-3 leading-relaxed theme-text-muted">
              Reach us through the channel that works best for you. We typically respond within one business day.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="https://wa.me/2347069931000"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border p-4 transition hover:-translate-y-0.5 theme-border theme-text"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block">WhatsApp</strong>
                  <span className="text-sm theme-text-muted">+234 706 993 1000</span>
                </span>
              </a>
              <a
                href="mailto:kninesupport@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border p-4 transition hover:-translate-y-0.5 theme-border theme-text"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00a8ff]/10 theme-text-brand">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block">Email</strong>
                  <span className="text-sm theme-text-muted">kninesupport@gmail.com</span>
                </span>
              </a>
              <a
                href="https://instagram.com/k_9tech"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border p-4 transition hover:-translate-y-0.5 theme-border theme-text"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ff6b00]/10 theme-text-accent">
                  <Instagram className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block">Instagram</strong>
                  <span className="text-sm theme-text-muted">@k_9tech</span>
                </span>
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleInquirySubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border p-7 theme-border sm:p-9"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <h3 className="text-2xl font-bold theme-text">Start a project</h3>
            <p className="mt-2 theme-text-muted">Complete the form and continue the conversation securely in WhatsApp.</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium theme-text">Your name</span>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-glow)] theme-border theme-bg theme-text"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium theme-text">Business name</span>
                <input
                  type="text"
                  name="business"
                  required
                  autoComplete="organization"
                  className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-glow)] theme-border theme-bg theme-text"
                  placeholder="Business or brand"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium theme-text">Service needed</span>
                <select
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-glow)] theme-border theme-bg theme-text"
                >
                  <option value="" disabled>Select a service</option>
                  <option>Website development</option>
                  <option>AI integration or automation</option>
                  <option>AI advert video</option>
                  <option>Brand identity or design</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium theme-text">Budget range</span>
                <select
                  name="budget"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-glow)] theme-border theme-bg theme-text"
                >
                  <option value="" disabled>Select a range</option>
                  <option>Still exploring</option>
                  <option>Under $500</option>
                  <option>$500–$1,500</option>
                  <option>$1,500–$5,000</option>
                  <option>$5,000+</option>
                </select>
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium theme-text">Tell us about your project</span>
              <textarea
                name="details"
                required
                rows={5}
                className="w-full resize-y rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-glow)] theme-border theme-bg theme-text"
                placeholder="What would you like to create, improve or automate?"
              />
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white theme-bg-brand shadow-[0_0_20px_var(--color-brand-glow)] transition hover:-translate-y-0.5 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2 sm:w-auto"
            >
              Continue on WhatsApp
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

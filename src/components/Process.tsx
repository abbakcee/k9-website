import React from 'react';
import { motion } from 'motion/react';
import { Compass, Lightbulb, Rocket, Wrench } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'We learn about your business, audience, goals and the challenge you want to solve.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We shape the strategy, creative direction and practical roadmap for your project.',
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'Create',
    description: 'We design, build and refine the experience with clear progress updates along the way.',
    icon: Wrench,
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'We launch confidently, check the final experience and remain available as you grow.',
    icon: Rocket,
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 theme-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] theme-text-brand">
            Simple, transparent process
          </p>
          <h2 className="mb-4 text-3xl font-bold theme-text md:text-4xl">HOW WE WORK</h2>
          <div className="mx-auto mb-8 h-1 w-24 rounded-full theme-bg-brand shadow-[0_0_10px_var(--color-brand-glow)]" />
          <p className="text-lg theme-text-muted">
            From the first conversation to launch, every step is focused on a clear business outcome.
          </p>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-[var(--border-color)] lg:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative rounded-2xl border p-7 theme-border theme-text"
                style={{ backgroundColor: 'var(--card-bg)' }}
              >
                <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border theme-border theme-bg-secondary">
                  <Icon className="h-8 w-8 theme-text-brand" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 rounded-full px-2.5 py-1 text-xs font-bold text-white theme-bg-brand">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed theme-text-muted">{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

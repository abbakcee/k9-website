import React from 'react';
import { Bot, Layout, PhoneCall, Image as ImageIcon, PenTool, Megaphone } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'AI Chatbot Assistant',
    description: 'Engage, qualify and support your customers 24/7 automatically.',
    icon: Bot,
  },
  {
    title: 'Websites',
    description: 'Modern, responsive websites that turn visitors into customers.',
    icon: Layout,
  },
  {
    title: 'AI Phone Assistant',
    description: 'Never miss a call again. We answer, assist and capture every lead.',
    icon: PhoneCall,
  },
  {
    title: 'Posters',
    description: 'Eye-catching designs that communicate and convert.',
    icon: ImageIcon,
  },
  {
    title: 'Logos',
    description: 'Unique, memorable logos that build trust and identity.',
    icon: PenTool,
  },
  {
    title: 'Brand Advertising',
    description: 'Creative ads that reach your audience and drive real results.',
    icon: Megaphone,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 theme-bg-secondary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-text">WHAT WE DO</h2>
          <div className="w-24 h-1 theme-bg-brand mx-auto mb-8 rounded-full shadow-[0_0_10px_var(--color-brand-glow)]" />
          <p className="text-lg theme-text-muted">
            We focus on businesses that are ready to <span className="theme-text-brand">grow, compete</span>, and <span className="theme-text-brand">stand out</span> in today's digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl border theme-border theme-text hover:-translate-y-2 transition-transform duration-300"
                style={{ backgroundColor: 'var(--card-bg)' }}
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 theme-bg-brand/10" style={{ backgroundColor: 'rgba(0, 168, 255, 0.1)' }}>
                  <Icon className="w-7 h-7 theme-text-brand" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="theme-text-muted leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl border border-dashed theme-border text-center max-w-4xl mx-auto"
        >
          <p className="text-sm uppercase tracking-widest theme-text-accent font-semibold mb-2">Our Target</p>
          <p className="text-lg md:text-xl theme-text">
            Restaurants, Cafés, Gyms, Clinics, Real Estate, and more.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

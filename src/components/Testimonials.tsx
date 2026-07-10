import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      text: "K-9 completely transformed our digital presence. The AI chatbot has saved us hours every day, and our new website is actually bringing in leads.",
      author: "Aisha",
      role: "Café Owner"
    },
    {
      text: "The phone assistant means I never miss a client call while I'm with a patient. Highly professional and perfectly integrated into our brand.",
      author: "Dr. Ahmed M.",
      role: "Clinic Director"
    },
    {
      text: "Sleek logos and posters that perfectly captured our vision. The advertising campaigns delivered real, measurable ROI within the first month.",
      author: "David.",
      role: "Real Estate Agent"
    }
  ];

  return (
    <section id="testimonials" className="py-24 theme-bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-text">CLIENT SUCCESS</h2>
          <div className="w-24 h-1 theme-bg-accent mx-auto mb-8 rounded-full shadow-[0_0_10px_rgba(255,107,0,0.5)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl border theme-border relative"
              style={{ backgroundColor: 'var(--card-bg)' }}
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 opacity-10 theme-text-brand" />
              <p className="theme-text-muted leading-relaxed mb-8 relative z-10">"{test.text}"</p>
              <div>
                <h4 className="font-bold theme-text">{test.author}</h4>
                <p className="text-sm theme-text-brand">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

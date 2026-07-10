import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

export function Portfolio() {
  const projects = [
    { title: 'Project One', category: 'Web Development' },
    { title: 'Project Two', category: 'AI Integration' },
    { title: 'Project Three', category: 'Brand Identity' },
    { title: 'Project Four', category: 'Social Campaign' },
  ];

  return (
    <section id="portfolio" className="py-24 theme-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-text">OUR RECENT WORK</h2>
          <div className="w-24 h-1 theme-bg-brand mx-auto mb-8 rounded-full shadow-[0_0_10px_var(--color-brand-glow)]" />
          <p className="text-lg theme-text-muted">
            A showcase of our latest digital solutions. (Images to be uploaded soon).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[16/9] border theme-border flex items-center justify-center bg-black/20"
              style={{ backgroundColor: 'var(--card-bg)' }}
            >
              {/* Image Placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 opacity-60 group-hover:opacity-100 transition-opacity z-10">
                <span className="text-sm uppercase tracking-widest theme-text-brand font-semibold mb-2">{project.category}</span>
                <h3 className="text-2xl font-bold theme-text">{project.title}</h3>
                <p className="mt-4 text-sm theme-text-muted max-w-xs">Image placeholder - Upload image to replace this block.</p>
              </div>
              
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <div className="w-10 h-10 rounded-full theme-bg flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 theme-text-brand" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

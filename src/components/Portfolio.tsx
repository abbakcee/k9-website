import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Images, X } from 'lucide-react';

const projects = [
  {
    title: 'Hillside Website',
    category: 'Web Development',
    description:
      'A cinematic digital experience for a luxury hillside residence, pairing immersive architectural imagery with a refined, editorial layout.',
    achievement:
      'K-9 shaped the project around the property visuals, building a responsive experience with strong typography, considered pacing and a seamless journey from exterior to interior spaces.',
    images: [
      { src: '/portfolio/hillside/home.png', alt: 'Hillside website home page' },
      { src: '/portfolio/hillside/interior.png', alt: 'Hillside website interior view' },
      { src: '/portfolio/hillside/outdoors.png', alt: 'Hillside website outdoor view' },
    ],
  },
  {
    title: 'K-9 Intelligence',
    category: 'AI Integration',
    description:
      'An AI-powered workspace that brings intelligent tools, lead tracking and everyday business workflows into one focused web application.',
    achievement:
      'K-9 combined a clear dashboard interface with practical AI features and a structured lead-tracking experience, making complex automation feel approachable and easy to use.',
    images: [
      { src: '/portfolio/k9-intelligence/main.png', alt: 'K-9 Intelligence main dashboard' },
      { src: '/portfolio/k9-intelligence/ai-studio.png', alt: 'K-9 Intelligence AI studio' },
      { src: '/portfolio/k9-intelligence/lead-tracker.png', alt: 'K-9 Intelligence lead tracker' },
    ],
  },
  {
    title: 'P-Fitness Website',
    category: 'Web Development',
    description:
      'A bold fitness website designed to motivate action, communicate services quickly and give the brand a confident digital presence.',
    achievement:
      'K-9 created a responsive, conversion-focused layout using energetic imagery, high-contrast content blocks and clear calls to action that guide visitors through the full experience.',
    images: [
      { src: '/portfolio/p-fitness/home.png', alt: 'P-Fitness website home page' },
      { src: '/portfolio/p-fitness/main.png', alt: 'P-Fitness website services section' },
      { src: '/portfolio/p-fitness/footer.png', alt: 'P-Fitness website footer' },
    ],
  },
  {
    title: 'Matcha Website',
    category: 'Web Development',
    description:
      'A fresh restaurant website that uses a natural visual direction to showcase the menu, atmosphere and personality of a modern matcha brand.',
    achievement:
      'K-9 translated the brand into a responsive web experience with inviting product photography, thoughtful content hierarchy and a smooth path from discovery to visit or order.',
    images: [
      { src: '/portfolio/matcha/home.png', alt: 'Matcha website home page' },
      { src: '/portfolio/matcha/main.png', alt: 'Matcha website menu section' },
      { src: '/portfolio/matcha/footer.png', alt: 'Matcha website footer' },
    ],
  },
];

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentImage, setCurrentImage] = useState(0);
  const activeProject = selectedProject === null ? null : projects[selectedProject];

  const closeProject = () => {
    setSelectedProject(null);
    setCurrentImage(0);
  };

  const showPreviousImage = () => {
    if (!activeProject) return;
    setCurrentImage((current) =>
      current === 0 ? activeProject.images.length - 1 : current - 1,
    );
  };

  const showNextImage = () => {
    if (!activeProject) return;
    setCurrentImage((current) => (current + 1) % activeProject.images.length);
  };

  useEffect(() => {
    if (!activeProject) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeProject();
      if (event.key === 'ArrowLeft') showPreviousImage();
      if (event.key === 'ArrowRight') showNextImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="portfolio" className="py-24 theme-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 theme-text">OUR RECENT WORK</h2>
          <div className="w-24 h-1 theme-bg-brand mx-auto mb-8 rounded-full shadow-[0_0_10px_var(--color-brand-glow)]" />
          <p className="text-lg theme-text-muted">
            Explore a selection of digital experiences built by K-9 for ambitious brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.button
              type="button"
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => {
                setSelectedProject(index);
                setCurrentImage(0);
              }}
              className="group relative overflow-hidden rounded-2xl aspect-[16/9] border theme-border text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)]"
              aria-label={`View ${project.title} case study`}
            >
              <img
                src={project.images[0].src}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-[#47c4ff]">
                  {project.category}
                </span>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{project.title}</h3>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all group-hover:border-[#47c4ff] group-hover:bg-[#00a8ff]">
                    <Images className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[100] overflow-y-auto bg-[#040813]/95 text-white backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            onClick={closeProject}
          >
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6 lg:p-10">
              <motion.div
                className="relative w-full max-w-7xl overflow-hidden rounded-3xl border border-[#00a8ff]/20 bg-[#0b1120] shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47c4ff]">
                      {activeProject.category}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">K-9 case study</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeProject}
                    autoFocus
                    className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium text-white transition hover:border-[#47c4ff] hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47c4ff]"
                    aria-label="Close project details"
                  >
                    <span className="hidden sm:inline">Close</span>
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)]">
                  <div className="border-b border-white/10 p-4 sm:p-6 lg:border-b-0 lg:border-r lg:p-8">
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeProject.images[currentImage].src}
                          src={activeProject.images[currentImage].src}
                          alt={activeProject.images[currentImage].alt}
                          className="aspect-[16/9] h-auto w-full object-contain"
                          initial={{ opacity: 0, scale: 0.99 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        />
                      </AnimatePresence>

                      <button
                        type="button"
                        onClick={showPreviousImage}
                        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#040813]/75 text-white backdrop-blur-sm transition hover:border-[#47c4ff] hover:bg-[#00a8ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47c4ff] sm:left-5"
                        aria-label="Show previous image"
                      >
                        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={showNextImage}
                        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#040813]/75 text-white backdrop-blur-sm transition hover:border-[#47c4ff] hover:bg-[#00a8ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47c4ff] sm:right-5"
                        aria-label="Show next image"
                      >
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </button>

                      <div className="absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#040813]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm sm:bottom-5 sm:right-5">
                        {currentImage + 1} / {activeProject.images.length}
                      </div>
                    </div>

                    <div className="mt-4 flex justify-center gap-2" aria-label="Choose gallery image">
                      {activeProject.images.map((image, imageIndex) => (
                        <button
                          type="button"
                          key={image.src}
                          onClick={() => setCurrentImage(imageIndex)}
                          className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47c4ff] ${
                            currentImage === imageIndex
                              ? 'w-8 bg-[#00a8ff]'
                              : 'w-2.5 bg-white/25 hover:bg-white/50'
                          }`}
                          aria-label={`Show image ${imageIndex + 1}`}
                          aria-current={currentImage === imageIndex ? 'true' : undefined}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
                    <span className="mb-5 h-1 w-14 rounded-full bg-[#00a8ff] shadow-[0_0_16px_rgba(0,168,255,0.55)]" />
                    <h3 id="project-dialog-title" className="text-3xl font-bold sm:text-4xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-6 leading-relaxed text-slate-300">{activeProject.description}</p>

                    <div className="mt-8 border-l-2 border-[#00a8ff] pl-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#47c4ff]">
                        How we achieved it
                      </p>
                      <p className="mt-3 leading-relaxed text-slate-400">{activeProject.achievement}</p>
                    </div>

                    <p className="mt-8 text-sm text-slate-500">
                      Use the arrows, dots or keyboard controls to explore the project.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Images,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';

type Project = {
  title: string;
  category: string;
  description: string;
  achievement: string;
  outcomes: string[];
  images: { src: string; alt: string }[];
  featured?: boolean;
  status?: string;
  liveUrl?: string;
  liveLabel?: string;
};

const projects: Project[] = [
  {
    title: 'Hillside Website',
    category: 'Web Development',
    liveUrl: 'https://hillside-residence.abdulkachallah.chatgpt.site',
    liveLabel: 'Explore the live website',
    description:
      'A cinematic digital experience for a luxury hillside residence, pairing immersive architectural imagery with a refined, editorial layout.',
    achievement:
      'K-9 shaped the project around the property visuals, building a responsive experience with strong typography, considered pacing and a seamless journey from exterior to interior spaces.',
    outcomes: [
      'Immersive property storytelling across exterior and interior spaces',
      'Responsive presentation designed for desktop and mobile viewing',
      'Clear visual journey that keeps the architecture at the centre',
    ],
    images: [
      { src: '/portfolio/hillside/home.png', alt: 'Hillside website home page' },
      { src: '/portfolio/hillside/interior.png', alt: 'Hillside website interior view' },
      { src: '/portfolio/hillside/outdoors.png', alt: 'Hillside website outdoor view' },
    ],
  },
  {
    title: 'K-9 Intelligence',
    category: 'AI Integration',
    liveUrl: 'https://k-9-studio.vercel.app',
    liveLabel: 'View live application',
    description:
      'An AI-powered workspace that brings intelligent tools, lead tracking and everyday business workflows into one focused web application.',
    achievement:
      'K-9 combined a clear dashboard interface with practical AI features and a structured lead-tracking experience, making complex automation feel approachable and easy to use.',
    outcomes: [
      'AI tools, leads and follow-ups brought into one focused workspace',
      'Complex business signals translated into a clear dashboard experience',
      'Structured workflows that support faster everyday decision-making',
    ],
    images: [
      { src: '/portfolio/k9-intelligence/main.png', alt: 'K-9 Intelligence main dashboard' },
      { src: '/portfolio/k9-intelligence/ai-studio.png', alt: 'K-9 Intelligence AI studio' },
      { src: '/portfolio/k9-intelligence/lead-tracker.png', alt: 'K-9 Intelligence lead tracker' },
    ],
  },
  {
    title: 'P-Fitness Website',
    category: 'Web Development',
    liveUrl: 'https://pfitness-phi.vercel.app',
    liveLabel: 'View live website',
    description:
      'A bold fitness website designed to motivate action, communicate services quickly and give the brand a confident digital presence.',
    achievement:
      'K-9 created a responsive, conversion-focused layout using energetic imagery, high-contrast content blocks and clear calls to action that guide visitors through the full experience.',
    outcomes: [
      'Stronger digital presentation for coaching and membership services',
      'Clear calls to action that guide visitors towards joining',
      'High-energy responsive experience aligned with the fitness brand',
    ],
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
    outcomes: [
      'Menu and brand atmosphere presented through an inviting visual system',
      'Simplified path from product discovery to visiting or ordering',
      'Responsive layout built for customers browsing on mobile',
    ],
    images: [
      { src: '/portfolio/matcha/home.png', alt: 'Matcha website home page' },
      { src: '/portfolio/matcha/main.png', alt: 'Matcha website menu section' },
      { src: '/portfolio/matcha/footer.png', alt: 'Matcha website footer' },
    ],
  },
  {
    title: 'Order & Crumb',
    category: 'Business Operations Concept',
    status: 'Live Beta Concept',
    featured: true,
    liveUrl: 'https://order-and-crumb.vercel.app/?try=1',
    liveLabel: 'Explore the live concept',
    description:
      'A flexible order-management concept for small businesses that receive customer requests through WhatsApp or Instagram. The current beta uses a bakery workspace to demonstrate how the wider system can work.',
    achievement:
      'K-9 chose bakery ordering as a focused real-world use case, then designed a reusable workflow that turns pasted customer conversations into reviewable order drafts and tracks requirements, deposits, balances and fulfilment from confirmation through delivery.',
    outcomes: [
      'A reusable workflow for organising social-media and messaging orders',
      'Customer requests, payment records and fulfilment status kept in one workspace',
      'A no-signup bakery demonstration created to test the broader business concept safely',
    ],
    images: [
      {
        src: '/portfolio/order-and-crumb/dashboard.jpg',
        alt: 'Order & Crumb bakery owner dashboard in practice mode',
      },
      {
        src: '/portfolio/order-and-crumb/orders.jpg',
        alt: 'Order & Crumb order pipeline with status and balance tracking',
      },
      {
        src: '/portfolio/order-and-crumb/order-details.jpg',
        alt: 'Order & Crumb order details and payment history panel',
      },
    ],
  },
];

const advertVideos = [
  {
    title: 'K-9 AI Brand Film',
    label: 'Original Brand Film',
    description:
      'A cinematic AI-led brand reveal built around K-9\'s robotic canine identity, blue visual language and smarter-business positioning.',
    achievement:
      'K-9 developed the visual concept, directed the sequence and shaped the pacing into a concise vertical film designed for social campaigns and mobile-first audiences.',
    video: '/portfolio/ai-adverts/k9-ai-brand-film.mp4',
    poster: '/portfolio/ai-adverts/k9-ai-brand-film.webp',
  },
  {
    title: 'AI Sneaker Reveal',
    label: 'Concept Advert',
    description:
      'A premium product-reveal concept using dramatic red lighting, atmospheric smoke and controlled camera movement to build anticipation.',
    achievement:
      'The concept combines AI-generated product visuals with cinematic shot progression and a clear final reveal, demonstrating how K-9 can turn a product idea into a polished short-form advert.',
    video: '/portfolio/ai-adverts/ai-sneaker-reveal.mp4',
    poster: '/portfolio/ai-adverts/ai-sneaker-reveal.webp',
  },
  {
    title: 'AI Sneaker Craft',
    label: 'Concept Advert',
    description:
      'A craftsmanship-focused product story that moves from close-up construction details to the finished footwear reveal.',
    achievement:
      'K-9 used AI-assisted visual storytelling to create tactile material detail, workshop atmosphere and a deliberate build-to-reveal structure suited to product and fashion campaigns.',
    video: '/portfolio/ai-adverts/ai-sneaker-craft.mp4',
    poster: '/portfolio/ai-adverts/ai-sneaker-craft.webp',
  },
  {
    title: 'Escape Lagos',
    label: 'AI Competition Project',
    description:
      'A high-energy, game-inspired action trailer set across Lagos—following an operative from an aerial cargo drop and parachute landing into rain-slicked city streets.',
    achievement:
      'Created for an AI creative competition, this piece combines custom HUD motion graphics, cinematic pacing and location-driven storytelling—showcasing how K-9 can craft bold, high-impact brand advertisements and promotional campaigns.',
    video: '/portfolio/ai-adverts/escape-lagos.mp4',
    poster: '/portfolio/ai-adverts/escape-lagos.webp',
  },
  {
    title: 'Another Hustle Begins',
    label: 'AI Competition Project',
    description:
      'A 3D animated short story following a tired café worker whose evening turns around when client website requests arrive on her phone, sparking a late-night build session.',
    achievement:
      'Produced as an AI competition entry, this film pairs expressive 3D character animation with relatable narrative pacing—demonstrating K-9\'s ability to produce engaging product commercials and character-led brand storytelling.',
    video: '/portfolio/ai-adverts/another-hustle-begins.mp4',
    poster: '/portfolio/ai-adverts/another-hustle-begins.webp',
  },
  {
    title: 'Reichman University',
    label: 'AI Competition Project',
    description:
      'A narrative-driven campus film tracing a student\'s journey from first-day anticipation and collaborative studio sessions to graduation day.',
    achievement:
      'Developed for an AI video competition, the piece blends natural lighting, emotional continuity and cohesive brand framing—illustrating how K-9 builds authentic promotional videos and AI-generated marketing campaigns for organizations.',
    video: '/portfolio/ai-adverts/reichman-university.mp4',
    poster: '/portfolio/ai-adverts/reichman-university.webp',
  },
];

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [selectedAdvert, setSelectedAdvert] = useState<number | null>(null);
  const [currentImage, setCurrentImage] = useState(0);
  const activeProject = selectedProject === null ? null : projects[selectedProject];
  const activeAdvert = selectedAdvert === null ? null : advertVideos[selectedAdvert];

  const closeOverlay = () => {
    setSelectedProject(null);
    setSelectedAdvert(null);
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
    if (!activeProject && !activeAdvert) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeOverlay();
      if (activeProject && event.key === 'ArrowLeft') showPreviousImage();
      if (activeProject && event.key === 'ArrowRight') showNextImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, activeAdvert]);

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
              className={`group relative aspect-[16/9] overflow-hidden rounded-2xl border theme-border text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)] ${
                project.featured ? 'md:col-span-2' : ''
              }`}
              aria-label={`View ${project.title} case study`}
            >
              <img
                src={project.images[0].src}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/45 to-transparent" />

              {project.status && (
                <span className="absolute left-5 top-5 rounded-full border border-[#47c4ff]/35 bg-[#040813]/80 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#74d3ff] backdrop-blur-md sm:left-7 sm:top-7">
                  {project.status}
                </span>
              )}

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

        <div className="mt-24">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] theme-text-brand">
              AI Video Production
            </p>
            <h3 className="text-3xl font-bold theme-text md:text-4xl">AI ADVERT VIDEOS</h3>
            <p className="mt-5 text-lg theme-text-muted">
              Short-form brand and product films created with AI-assisted visual direction,
              cinematic pacing and campaign-ready storytelling.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advertVideos.map((advert, index) => (
              <motion.button
                type="button"
                key={advert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedAdvert(index)}
                className="group relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-2xl border theme-border bg-[#050a14] text-left shadow-[0_20px_60px_rgba(0,0,0,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)]"
                aria-label={`Play ${advert.title}`}
              >
                <img
                  src={advert.poster}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040813] via-transparent to-[#040813]/10" />

                <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#040813]/70 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#74d3ff] backdrop-blur-md">
                  {advert.label}
                </span>

                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#00a8ff]/90 text-white shadow-[0_0_35px_rgba(0,168,255,0.45)] transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#47c4ff]">
                    AI Advert Video
                  </p>
                  <h4 className="mt-2 text-2xl font-bold text-white">{advert.title}</h4>
                  <p className="mt-2 text-sm text-slate-300">Tap to watch the full film</p>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mt-16 overflow-hidden rounded-3xl border border-[#00a8ff]/25 bg-[#071426] p-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.25)] sm:p-12"
          >
            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#00a8ff]/15 blur-3xl" />
            <div className="absolute -bottom-28 -right-20 h-64 w-64 rounded-full bg-[#ff6b00]/10 blur-3xl" />
            <div className="relative mx-auto max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#47c4ff]">
                Your project could be next
              </p>
              <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                Want work like this for your business?
              </h3>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
                Tell us what you want to build, improve or automate and we will help turn it into a focused digital experience.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl bg-[#00a8ff] px-7 py-3.5 font-semibold text-white shadow-[0_0_20px_rgba(0,168,255,0.4)] transition hover:-translate-y-0.5 hover:bg-[#079be8]"
                >
                  Start a project
                </a>
                <a
                  href="https://wa.me/2347069931000?text=Hi%20K-9%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-white/10"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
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
            onClick={closeOverlay}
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
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47c4ff]">
                        {activeProject.category}
                      </p>
                      {activeProject.status && (
                        <span className="rounded-full border border-[#47c4ff]/30 bg-[#00a8ff]/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#74d3ff]">
                          {activeProject.status}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-400">K-9 case study</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeOverlay}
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

                    <div className="mt-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#47c4ff]">
                        Project outcomes
                      </p>
                      <ul className="mt-4 space-y-3">
                        {activeProject.outcomes.map((outcome) => (
                          <li key={outcome} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00a8ff]" aria-hidden="true" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-l-2 border-[#00a8ff] pl-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#47c4ff]">
                        How we achieved it
                      </p>
                      <p className="mt-3 leading-relaxed text-slate-400">{activeProject.achievement}</p>
                    </div>

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00a8ff] px-6 py-3.5 font-semibold text-white shadow-[0_0_22px_rgba(0,168,255,0.35)] transition hover:-translate-y-0.5 hover:bg-[#079be8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#74d3ff]"
                      >
                        {activeProject.liveLabel ?? 'View live project'}
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}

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

      <AnimatePresence>
        {activeAdvert && (
          <motion.div
            className="fixed inset-0 z-[100] overflow-y-auto bg-[#040813]/95 text-white backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="advert-dialog-title"
            onClick={closeOverlay}
          >
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6 lg:p-10">
              <motion.div
                className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[#00a8ff]/20 bg-[#0b1120] shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#47c4ff]">
                      AI Advert Video
                    </p>
                    <p className="mt-1 text-sm text-slate-400">{activeAdvert.label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeOverlay}
                    autoFocus
                    className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium text-white transition hover:border-[#47c4ff] hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47c4ff]"
                    aria-label="Close advert video"
                  >
                    <span className="hidden sm:inline">Close</span>
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid lg:grid-cols-[minmax(300px,0.8fr)_minmax(0,1fr)]">
                  <div className="flex justify-center border-b border-white/10 bg-black/25 p-4 sm:p-6 lg:border-b-0 lg:border-r lg:p-8">
                    <video
                      key={activeAdvert.video}
                      src={activeAdvert.video}
                      poster={activeAdvert.poster}
                      controls
                      playsInline
                      preload="metadata"
                      className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-white/10 bg-black object-contain shadow-2xl"
                    >
                      Your browser does not support embedded video.
                    </video>
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
                    <span className="mb-5 h-1 w-14 rounded-full bg-[#00a8ff] shadow-[0_0_16px_rgba(0,168,255,0.55)]" />
                    <h3 id="advert-dialog-title" className="text-3xl font-bold sm:text-4xl">
                      {activeAdvert.title}
                    </h3>
                    <p className="mt-6 leading-relaxed text-slate-300">{activeAdvert.description}</p>

                    <div className="mt-8 border-l-2 border-[#00a8ff] pl-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#47c4ff]">
                        How we achieved it
                      </p>
                      <p className="mt-3 leading-relaxed text-slate-400">{activeAdvert.achievement}</p>
                    </div>

                    <p className="mt-8 text-sm text-slate-500">
                      Press play to watch with sound. The video loads only when this project is opened.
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

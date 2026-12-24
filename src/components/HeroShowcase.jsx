'use client';
import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Stagger, StaggerItem } from './MotionPrimitives';
import { site } from '@/lib/site';

const slides = [
  {
    id: 'toyota-noah-g-push-hybrid-2021',
    eyebrow: '// READY STOCK · DEMRA, DHAKA',
    title: 'Drive your next family car',
    subtitle: '2021 Toyota Noah G Push Hybrid · Grade 4.5 (B) · 7-Seater with dual power sliding doors.',
    name: 'Noah Hybrid',
    year: 2021,
    img: '/images/cars/noah-cutout.webp',
    tone: '#2b1313',
  },
  {
    id: 'toyota-esquire-2018',
    eyebrow: '// PREMIUM MPV · PAPERS UP TO DATE',
    title: 'Refined space for every mile',
    subtitle: '2018 Toyota Esquire · Registered 2024 · Premium silver with Japan condition.',
    name: 'Esquire',
    year: 2018,
    img: '/images/cars/esquire-cutout.webp',
    tone: '#161b22',
  },
];

export function HeroShowcase() {
  const reduced = useReducedMotion();
  const [now, setNow] = useState(0);
  const slide = slides[now];

  return (
    <section
      className="relative min-h-[100svh] max-h-[1020px] overflow-hidden bg-black text-white"
      aria-label="Featured cars in the showroom"
    >
      {/* Subtle atmospheric studio backdrop */}
      <motion.div
        key={`bg-${slide.id}`}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(65% 60% at 72% 48%, ${slide.tone} 0%, #09090b 65%, #000000 100%)`,
        }}
      />

      {/* Subtle architectural floor gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-linear-to-t from-black via-black/80 to-transparent"
      />

      <div className="shell relative flex min-h-[100svh] max-h-[1020px] flex-col justify-between pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.05fr_1.15fr]">
          {/* Left editorial copy */}
          <Stagger className="relative z-10 max-w-xl">
            <StaggerItem>
              <p className="text-xs font-semibold tracking-[0.2em] text-red uppercase sm:text-sm">
                {slide.eyebrow}
              </p>
            </StaggerItem>

            <StaggerItem>
              <h1 className="wide mt-4 text-4xl leading-[1.03] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-5 max-w-md text-base leading-relaxed text-silver sm:text-lg">
                {slide.subtitle}
              </p>
            </StaggerItem>

            <StaggerItem className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/cars/" className="btn-red rounded-full px-7">
                Browse cars
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/services/#pre-order" className="btn-white rounded-full px-7">
                Pre-order now
              </Link>
            </StaggerItem>
          </Stagger>

          {/* Right studio vehicle stage */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={reduced ? false : { opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, x: -20, scale: 0.98 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-[660px]"
              >
                {/* Ground shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[10%] bottom-[3%] h-[14%] rounded-[50%] bg-black/95 blur-2xl"
                />
                <img
                  src={slide.img}
                  alt={`Toyota ${slide.name}, ${slide.year}`}
                  fetchPriority={now === 0 ? 'high' : 'auto'}
                  className="relative w-full object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.85)]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom minimal slide switcher */}
        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-5">
          <div className="flex gap-8" role="group" aria-label="Choose a featured car">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === now}
                onClick={() => setNow(i)}
                className={`group relative pb-2 text-left transition-colors ${
                  i === now ? 'text-white' : 'text-silver/70 hover:text-white'
                }`}
              >
                <span className="wide block text-sm font-semibold sm:text-base">{s.name}</span>
                <span className="text-xs text-silver">{s.year} model</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[21px] h-[2px] transition-colors ${
                    i === now ? 'bg-red' : 'bg-transparent group-hover:bg-white/30'
                  }`}
                />
              </button>
            ))}
          </div>

          <p className="hidden text-xs tracking-[0.14em] text-silver uppercase sm:block">
            {site.name} · Since {site.since}
          </p>
        </div>
      </div>
    </section>
  );
}

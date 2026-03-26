'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const charVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.04,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

function AnimatedWord({ word, baseDelay = 0 }: { word: string; baseDelay?: number }) {
  return (
    <span className="inline-flex overflow-hidden" aria-label={word}>
      {word.split('').map((char, i) => (
        <motion.span
          key={i}
          custom={baseDelay + i}
          variants={charVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
          style={{ fontFamily: 'var(--font-syne), sans-serif' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero({ locale }: { locale: string }) {
  const t = useTranslations('hero');

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between px-6 pt-28 pb-10 md:px-10 md:pt-32 md:pb-12"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Hero text */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <div className="overflow-hidden">
          {/* Index label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xs tracking-[0.25em] uppercase mb-6 flex items-center gap-3"
            style={{ color: '#c8ff00', fontFamily: 'var(--font-jetbrains), monospace' }}
          >
            <span className="w-8 h-px inline-block" style={{ background: '#c8ff00' }} />
            {locale === 'en' ? '001 — Introduction' : '001 — Представление'}
          </motion.div>

          {/* Name */}
          <h1
            className="font-black uppercase leading-[0.88] tracking-tight"
            style={{
              fontSize: 'clamp(3.5rem, 13vw, 16rem)',
              fontFamily: 'var(--font-syne), sans-serif',
              fontWeight: 800,
            }}
          >
            <div>
              <AnimatedWord word={t('firstName')} baseDelay={0} />
            </div>
            <div style={{ color: '#c8ff00' }}>
              <AnimatedWord word={t('lastName')} baseDelay={8} />
            </div>
          </h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="mt-6 flex items-center gap-3"
          >
            <span
              className="text-sm md:text-base tracking-[0.2em] uppercase"
              style={{ color: '#f0eeea', fontFamily: 'var(--font-jetbrains), monospace' }}
            >
              {t('role')}
            </span>
            <span className="cursor-blink text-lg leading-none">_</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom row: tagline + CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 pt-10 border-t"
        style={{ borderColor: '#2e2e2e' }}
      >
        <p
          className="max-w-md text-sm md:text-base leading-relaxed"
          style={{ color: '#8a8a8a', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          {t('tagline')}
        </p>

        <button
          onClick={scrollToProjects}
          className="group flex items-center gap-3 text-sm tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer w-fit"
          style={{ fontFamily: 'var(--font-jetbrains), monospace', color: '#c8ff00' }}
        >
          <span
            className="w-10 h-px transition-all duration-300 group-hover:w-20"
            style={{ background: '#c8ff00' }}
          />
          {t('cta')}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 right-6 md:right-10 flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center"
          style={{ color: '#505050', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          scroll
        </span>
      </motion.div>
    </section>
  );
}

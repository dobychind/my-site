'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { experience } from '@/data/experience';
import { AnimatedSection } from './AnimatedSection';

function ExperienceItem({
  item,
  index,
  locale,
}: {
  item: (typeof experience)[number];
  index: number;
  locale: string;
}) {
  const t = useTranslations('experience');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-[1fr] md:grid-cols-[200px_1fr] gap-4 md:gap-10 py-8 border-b group"
      style={{ borderColor: '#2e2e2e' }}
    >
      {/* Period */}
      <div
        className="text-xs tracking-[0.1em] pt-1"
        style={{ color: '#686868', fontFamily: 'var(--font-jetbrains), monospace' }}
      >
        {item.period[locale as 'en' | 'ru']}
      </div>

      {/* Content */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3
            className="text-lg md:text-xl font-bold uppercase leading-tight transition-colors duration-200"
            style={{ fontFamily: 'var(--font-syne), sans-serif', color: '#f0eeea' }}
          >
            {t(`${item.id}.company` as Parameters<typeof t>[0])}
          </h3>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs shrink-0 transition-colors duration-200 mt-1"
              style={{ color: '#505050', fontFamily: 'var(--font-jetbrains), monospace' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#c8ff00')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#505050')}
            >
              ↗
            </a>
          )}
        </div>

        <div
          className="text-xs tracking-[0.15em] uppercase mb-3"
          style={{ color: '#c8ff00', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          {t(`${item.id}.role` as Parameters<typeof t>[0])}
        </div>

        <p
          className="text-sm leading-relaxed"
          style={{ color: '#7a7a7a', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          {t(`${item.id}.description` as Parameters<typeof t>[0])}
        </p>
      </div>
    </motion.div>
  );
}

export function Experience({ locale }: { locale: string }) {
  const t = useTranslations('experience');

  return (
    <section id="experience" className="px-6 py-24 md:px-10 md:py-32">
      {/* Marquee separator */}
      <div
        className="overflow-hidden py-4 mb-16 border-t border-b"
        style={{ borderColor: '#2e2e2e' }}
      >
        <div className="marquee-inner">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="text-xs tracking-[0.3em] uppercase mx-8 shrink-0"
              style={{ color: '#3a3a3a', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800 }}
            >
              {locale === 'en' ? 'EXPERIENCE' : 'ОПЫТ РАБОТЫ'}
              <span style={{ color: '#c8ff00' }}> * </span>
            </span>
          ))}
        </div>
      </div>

      <AnimatedSection className="flex items-center gap-4 mb-14">
        <span
          className="text-xs tracking-[0.25em] uppercase"
          style={{ color: '#c8ff00', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          003
        </span>
        <span className="flex-1 h-px" style={{ background: '#2e2e2e' }} />
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-black uppercase"
          style={{ fontFamily: 'var(--font-syne), sans-serif', color: '#f0eeea' }}
        >
          {t('title')}
        </h2>
      </AnimatedSection>

      <div className="border-t" style={{ borderColor: '#2e2e2e' }}>
        {experience.map((item, i) => (
          <ExperienceItem key={item.id} item={item} index={i} locale={locale} />
        ))}
      </div>
    </section>
  );
}

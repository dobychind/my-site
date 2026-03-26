'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function Contact() {
  const t = useTranslations('contact');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const links = [
    {
      label: t('emailLabel'),
      value: t('email'),
      href: `mailto:${t('email')}`,
    },
    {
      label: t('telegramLabel'),
      value: t('telegram'),
      href: `https://${t('telegram')}`,
    },
    {
      label: 'GitHub',
      value: 'github.com/dobychind',
      href: 'https://github.com/dobychind',
    },
  ];

  return (
    <section
      id="contact"
      className="px-6 py-24 md:px-10 md:py-32 relative overflow-hidden"
      ref={ref}
    >
      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-[20vw] font-black uppercase leading-none select-none"
          style={{
            fontFamily: 'var(--font-syne), sans-serif',
            color: 'transparent',
            WebkitTextStroke: '1px #1a1a1a',
            whiteSpace: 'nowrap',
          }}
        >
          CONTACT
        </span>
      </div>

      <div className="relative z-10 max-w-3xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span
            className="text-xs tracking-[0.25em] uppercase"
            style={{ color: '#c8ff00', fontFamily: 'var(--font-jetbrains), monospace' }}
          >
            004
          </span>
          <span className="w-16 h-px" style={{ background: '#2e2e2e' }} />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.9] mb-8 whitespace-pre-line"
          style={{ fontFamily: 'var(--font-syne), sans-serif', color: '#f0eeea' }}
        >
          {t('title')}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-sm mb-14"
          style={{ color: '#7a7a7a', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          {t('subtitle')}
        </motion.p>

        {/* Links */}
        <div className="flex flex-col gap-4">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="group flex items-center gap-4 py-4 border-b transition-all duration-200"
              style={{ borderColor: '#2e2e2e' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#c8ff00')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#2e2e2e')}
            >
              <span
                className="text-[10px] tracking-[0.2em] uppercase w-20 shrink-0"
                style={{ color: '#505050', fontFamily: 'var(--font-jetbrains), monospace' }}
              >
                {link.label}
              </span>
              <span
                className="text-sm md:text-base transition-colors duration-200 group-hover:text-white"
                style={{ color: '#888888', fontFamily: 'var(--font-jetbrains), monospace' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f0eeea')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#888888')}
              >
                {link.value}
              </span>
              <span
                className="ml-auto opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0"
                style={{ color: '#c8ff00' }}
              >
                ↗
              </span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-24 pt-8 border-t flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{ borderColor: '#2e2e2e' }}
      >
        <span
          className="text-xs tracking-[0.15em]"
          style={{ color: '#555555', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          © {new Date().getFullYear()} — Dmitry Dobychin
        </span>
        <span
          className="text-xs tracking-[0.15em]"
          style={{ color: '#555555', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          Moscow, Russia
        </span>
      </motion.div>
    </section>
  );
}

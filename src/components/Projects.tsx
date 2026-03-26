'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { projects } from '@/data/projects';
import { AnimatedSection } from './AnimatedSection';

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const t = useTranslations('projects');
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative border p-6 md:p-8 transition-all duration-300 cursor-default"
      style={{
        borderColor: '#2e2e2e',
        background: '#0d0d0d',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#c8ff00';
        e.currentTarget.style.background = '#0f110a';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#2e2e2e';
        e.currentTarget.style.background = '#0d0d0d';
      }}
    >
      {/* Corner accent */}
      <span
        className="absolute top-0 left-0 w-3 h-px transition-all duration-300 group-hover:w-8"
        style={{ background: '#c8ff00' }}
      />
      <span
        className="absolute top-0 left-0 w-px h-3 transition-all duration-300 group-hover:h-8"
        style={{ background: '#c8ff00' }}
      />

      {/* Index */}
      <div
        className="text-xs mb-4 tabular-nums"
        style={{ color: '#7a7a7a', fontFamily: 'var(--font-jetbrains), monospace' }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Name */}
      <h3
        className="text-xl md:text-2xl font-bold uppercase leading-tight mb-3"
        style={{ fontFamily: 'var(--font-syne), sans-serif', color: '#f0eeea' }}
      >
        {t(`${project.id}.name` as Parameters<typeof t>[0])}
      </h3>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-6"
        style={{ color: '#8a8a8a', fontFamily: 'var(--font-jetbrains), monospace' }}
      >
        {t(`${project.id}.description` as Parameters<typeof t>[0])}
      </p>

      {/* Stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[10px] tracking-[0.12em] uppercase px-2 py-1 border"
            style={{
              fontFamily: 'var(--font-jetbrains), monospace',
              borderColor: '#3a3a3a',
              color: '#7a7a7a',
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Link */}
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase transition-colors duration-200"
          style={{ color: '#c8ff00', fontFamily: 'var(--font-jetbrains), monospace' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#f0eeea')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#c8ff00')}
          onClick={(e) => e.stopPropagation()}
        >
          {t('view')} <span>↗</span>
        </a>
      )}
    </motion.div>
  );
}

export function Projects() {
  const t = useTranslations('projects');

  return (
    <section id="projects" className="px-6 py-24 md:px-10 md:py-32">
      <AnimatedSection className="flex items-center gap-4 mb-14">
        <span
          className="text-xs tracking-[0.25em] uppercase"
          style={{ color: '#c8ff00', fontFamily: 'var(--font-jetbrains), monospace' }}
        >
          002
        </span>
        <span className="flex-1 h-px" style={{ background: '#2e2e2e' }} />
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-black uppercase"
          style={{ fontFamily: 'var(--font-syne), sans-serif', color: '#f0eeea' }}
        >
          {t('title')}
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export function Nav({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = () => {
    const next = locale === 'en' ? 'ru' : 'en';
    const withoutLocale = pathname.replace(/^\/(en|ru)/, '') || '/';
    router.push(`/${next}${withoutLocale}`);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10"
      style={{ background: 'linear-gradient(to bottom, #080808ee 0%, transparent 100%)' }}
    >
      <span
        className="text-xs tracking-[0.2em] uppercase cursor-pointer"
        style={{ fontFamily: 'var(--font-jetbrains), monospace', color: '#c8ff00' }}
        onClick={() => scrollTo('hero')}
      >
        dd.dev
      </span>

      <div className="flex items-center gap-6 md:gap-8">
        {(['projects', 'experience', 'contact'] as const).map((key) => (
          <button
            key={key}
            onClick={() => scrollTo(key)}
            className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 cursor-pointer"
            style={{
              fontFamily: 'var(--font-jetbrains), monospace',
              color: '#8a8a8a',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#f0eeea')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8a8a8a')}
          >
            {t(key)}
          </button>
        ))}

        <button
          onClick={switchLocale}
          className="text-xs tracking-[0.15em] border px-2 py-1 transition-all duration-200 cursor-pointer"
          style={{
            fontFamily: 'var(--font-jetbrains), monospace',
            borderColor: '#484848',
            color: '#8a8a8a',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#c8ff00';
            e.currentTarget.style.color = '#c8ff00';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#484848';
            e.currentTarget.style.color = '#8a8a8a';
          }}
        >
          {locale === 'en' ? 'RU' : 'EN'}
        </button>
      </div>
    </motion.nav>
  );
}

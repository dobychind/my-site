export const experience = [
  {
    id: 'roseximbank',
    period: { en: 'Sep 2025 — Present', ru: 'Сент 2025 — н.в.' },
    url: null,
  },
  {
    id: 'korovin',
    period: { en: 'Mar 2025 — Present', ru: 'Март 2025 — н.в.' },
    url: 'https://ilyakorovin.com',
  },
  {
    id: 'mossoft',
    period: { en: 'Feb 2023 — Jan 2026', ru: 'Фев 2023 — Янв 2026' },
    url: null,
  },
  {
    id: 'adm',
    period: { en: 'Feb 2024 — Mar 2025', ru: 'Фев 2024 — Март 2025' },
    url: 'https://thdm.ru',
  },
] as const;

export type Experience = (typeof experience)[number];

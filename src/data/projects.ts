export const projects = [
  {
    id: 'ilyakorovin',
    url: 'https://ilyakorovin.com',
    stack: ['Next.js', 'TypeScript', 'Strapi v5', 'Python', 'aiogram', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    id: 'roseximbank',
    url: null,
    stack: ['JavaScript', 'ECharts', 'Python', 'PostgreSQL', 'Polymatica'],
  },
  {
    id: 'odiumshop',
    url: 'https://odiumshop.ru',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Caddy'],
  },
  {
    id: 'thdm',
    url: 'https://thdm.ru',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
] as const;

export type Project = (typeof projects)[number];

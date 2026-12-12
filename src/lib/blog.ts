import type { Locale } from '~/i18n';

export const blogCategories = ['tech', 'study', 'research'] as const;
export type BlogCategory = (typeof blogCategories)[number];

const labels: Record<Locale, Record<BlogCategory, string>> = {
  zh: { tech: '技术', study: '学习', research: '研究' },
  en: { tech: 'Technology', study: 'Learning', research: 'Research' },
};
const descriptions: Record<Locale, Record<BlogCategory, string>> = {
  zh: {
    tech: '从一个具体的故障出发，追到代码里，再看修复解决了什么、又付出了什么代价。',
    study: '用几个能手算的例子，把课堂里的定义和公式拆开来看。',
    research: '读医疗 AI 和具身智能的论文时，我最关心模型做了什么决定，又是怎样验证的。',
  },
  en: {
    tech: 'Following a bug into the code, testing a fix and weighing what it costs.',
    study: 'Small examples you can work through by hand, from definitions to equations.',
    research: 'Reading papers on medical and embodied AI with two questions in mind: what does the model decide, and how was that tested?',
  },
};
export const categoryLabel = (category: BlogCategory, lang: Locale) => labels[lang][category];
export const categoryDescription = (category: BlogCategory, lang: Locale) => descriptions[lang][category];
export const blogPath = (slug: string) => `/${slug}/`;
export const categoryPath = (category: BlogCategory) => `/category/${category}/`;

/** File names, routes, and the authoring CLI use the same flat, unambiguous identity. */
export function postIdentity(filename: string): { slug: string; lang: Locale; id: string } {
  const match = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.(zh|en)\.mdx?$/.exec(filename);
  if (!match) throw new Error(`Invalid article filename: ${filename}. Use slug.zh.md or slug.en.mdx.`);
  if (['blog', 'category', 'en', 'index', 'notes', 'rss'].includes(match[1]!)) throw new Error(`Reserved article slug: ${match[1]}.`);
  return { slug: match[1]!, lang: match[2] as Locale, id: `${match[1]}.${match[2]}` };
}

export function isISODate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** Publication dates are calendar days in the owner's timezone, not the build server's. */
export function shanghaiDate(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now);
}

export function publicationDateReached(date: Date | string, now = new Date()): boolean {
  if (date instanceof Date && !Number.isFinite(date.getTime())) return false;
  const value = date instanceof Date ? date.toISOString().slice(0, 10) : date;
  return isISODate(value) && value <= shanghaiDate(now);
}

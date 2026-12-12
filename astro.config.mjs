// @ts-check
import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';
import { focusableTables } from './integrations/focusable-tables.mjs';
import { articleTypography } from './integrations/article.mjs';

const site = process.env.SITE_URL ?? 'https://blog.arietids.net';
const preview = process.env.CONTENT_MODE === 'preview';

export default defineConfig({
  site,
  output: 'static',
  scopedStyleStrategy: 'class',
  outDir: preview ? './out' : './dist',
  // The isolated authoring test shares dependencies, never the content store.
  cacheDir: preview ? './.astro/preview-cache' : './.astro/cache',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['zh', 'en'],
    defaultLocale: 'zh',
    routing: { prefixDefaultLocale: false },
  },
  env: {
    schema: {
      // Unset: `preview` under `astro dev`, `public` under `astro build`.
      CONTENT_MODE: envField.enum({
        context: 'server',
        access: 'public',
        values: ['public', 'preview'],
        optional: true,
      }),
    },
  },
  integrations: [mdx(), preview && {
    name: 'local-preview-font',
    hooks: {
      'astro:build:done': async () => {
        const { previewFont } = await import('./scripts/fonts.mjs');
        await previewFont();
      },
    },
  }],
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, focusableTables, articleTypography] }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});

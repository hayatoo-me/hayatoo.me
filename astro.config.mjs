// @ts-check
import partytown from '@astrojs/partytown';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import metaTags from 'astro-meta-tags';
import { defineConfig } from 'astro/config';
import Unfonts from 'unplugin-fonts/vite';

import devtools from './integrations/devtools/index.mjs';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  build: {
    format: 'directory',
    // CSSをインライン化するしきい値
    inlineStylesheets: 'auto', // 'always' または 'never'
  },
  srcDir: './src',
  site: 'https://hayatoo.me',
  integrations: [
    sitemap(),
    partytown(),
    react(),
    icon(),
    metaTags(),
    devtools(),
  ],
  vite: {
    plugins: [
      tailwindcss(),
      Unfonts({
        fontsource: {
          families: [
            {
              name: 'Barlow Condensed',
              weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
              styles: ['normal', 'italic'],
            },
            {
              name: 'Noto Sans JP Variable',
              weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
              styles: ['normal'],
            },
            {
              name: 'Rajdhani',
              weights: [300, 400, 500, 600, 700],
              styles: ['normal'],
            },
            {
              name: 'Space Mono',
              weights: [400, 700],
              styles: ['normal', 'italic'],
            },
          ],
        },
      }),
    ],
    build: {
      minify: false,
    },
  },
});

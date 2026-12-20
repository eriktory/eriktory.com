// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import UnoCSS from 'unocss/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://eriktory.com',
  integrations: [react(), sitemap(), UnoCSS({ injectReset: true })],

  devToolbar: {
    enabled: false,
  },

  vite: {
    plugins: [],
  },
});

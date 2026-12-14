// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

import icon from 'astro-icon';
import { satteri } from '@astrojs/markdown-satteri';
import { linkCardPlugin } from './plugins/satteri-link-card';

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: satteri({ mdastPlugins: [linkCardPlugin] })
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), ...(import.meta.env.PROD ? [] : [keystatic()]), icon()]
});
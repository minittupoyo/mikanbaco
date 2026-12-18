// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

import icon from 'astro-icon';
import { satteri } from '@astrojs/markdown-satteri';
import { linkCardPlugin } from './plugins/satteri-link-card';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: satteri({ mdastPlugins: [linkCardPlugin] })
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), ...(import.meta.env.PROD ? [] : [keystatic()]), icon()],
  // Keystaticのlocalストレージはworkerdで動かないためdevではNodeを使う
  adapter: import.meta.env.PROD ? cloudflare() : undefined,
  site: "https://mikanba.com"
});

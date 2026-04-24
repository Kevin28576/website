// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Road Rage",
      cssVariable: "--font-grunge",
      fallbacks: ["system-ui"]
    },
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      fallbacks: ["monospace"],
      weights: [400, 500, 600, 700, 800],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Noto Sans TC",
      cssVariable: "--font-cjk",
      fallbacks: ["PingFang TC", "Microsoft JhengHei", "system-ui", "sans-serif"],
      weights: [400, 500, 700],
    }],
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()],
  site: "https://grunge.pages.dev"
});

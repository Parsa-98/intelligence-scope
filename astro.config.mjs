// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thinkinggravity.com',
  integrations: [
    sitemap({
      // keep noindex pages out of the sitemap
      filter: (page) => !/\/(thanks|search|404)\/?$/.test(page),
    }),
  ],
  // Astro's HTML compressor was eating the space between a word and an inline
  // link ("the address is<a ...>"). Leaving the markup as written costs a few
  // KB before gzip and keeps the prose correct.
  compressHTML: false,
  // Redirects live in public/_redirects, as real 301s from Netlify. Astro's own
  // redirects option would only write meta refresh pages, so it is not used.
});

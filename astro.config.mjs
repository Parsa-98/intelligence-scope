// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { lastmodFor } from './src/lib/sitemap-dates.mjs';

export default defineConfig({
  site: 'https://thinkinggravity.com',
  integrations: [
    sitemap({
      // keep noindex pages out of the sitemap
      filter: (page) => !/\/(thanks|search|404)\/?$/.test(page),
      // each page's real last changed date (see src/lib/sitemap-dates.mjs)
      serialize(item) {
        const d = lastmodFor(item.url);
        if (d) item.lastmod = d;
        return item;
      },
    }),
  ],
  // Astro's HTML compressor was eating the space between a word and an inline
  // link ("the address is<a ...>"). Leaving the markup as written costs a few
  // KB before gzip and keeps the prose correct.
  compressHTML: false,
  // Every page address ends with a slash, matching the sitemap and the canonical
  // tags. In the dev server an address without one shows a 404, which catches
  // links written the wrong way before they go live.
  trailingSlash: 'always',
  // Redirects live in public/_redirects, as real 301s from Netlify. Astro's own
  // redirects option would only write meta refresh pages, so it is not used.
});

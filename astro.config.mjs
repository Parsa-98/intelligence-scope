// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Change this to your real domain when you have one.
  site: 'https://intelligence-scope.netlify.app',
  integrations: [
    sitemap({
      // keep noindex pages out of the sitemap
      filter: (page) => !/\/(thanks|search)\/?$/.test(page),
    }),
  ],
  // Astro's HTML compressor was eating the space between a word and an inline
  // link ("the address is<a ...>"). Leaving the markup as written costs a few
  // KB before gzip and keeps the prose correct.
  compressHTML: false,
  redirects: {
    // Latest was replaced by AI News
    '/latest': '/news',
    '/articles': '/news',
    // /compare/<slug> pages are listed on the Best AI hub
    '/compare': '/best',
    // removed pages: the site does not sell advertising and uses no affiliate links
    '/advertise': '/contact',
    '/affiliate-disclosure': '/editorial-policy',
  },
});

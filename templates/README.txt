TEMPLATES
=========

Four starting files, one for each kind of article on the site. Nothing in this
folder is published. It sits outside src/pages, so Astro ignores it.

HOW TO USE ONE
--------------
In VS Code:

  1. Click the template you want in this folder.
  2. Ctrl + C, then click the folder it belongs in, then Ctrl + V.
  3. Right-click the copy, Rename, and give it the file name you want.
     That name becomes the web address.
  4. Edit it.

  deep-dive.md   ->  src/pages/articles/     appears under Deep Dives
  ai-basics.md   ->  src/pages/articles/     appears under AI Basics
  news.md        ->  src/pages/news/         appears under AI News
  roundup.md     ->  src/pages/best/         appears under Best AI

Copying the file rather than pasting text out of a chat window avoids the
character substitution problem that breaks the settings block at the top.

WHAT DECIDES WHERE IT APPEARS
-----------------------------
For articles, the `cluster` line. It must read exactly "AI Basics" or
"Deep Dives". Set `topic` to the same thing.

For news and roundups, the folder is enough.

BEFORE YOU PUBLISH
------------------
  - Every date in YYYY-MM-DD form, in quotes.
  - Every value that contains a colon must be in double quotes.
  - Indentation in the settings block is two spaces, never tabs.
  - Add `draft: true` to keep a file out of every listing while you work on it.

The full field reference is in PUBLISHING.md. The house rules on tone, tables,
charts and sources are in there too.

INTELLIGENCE SCOPE — full site build
=====================================

INSTALL
-------
1. VS Code terminal, confirm you are in my-site:   pwd
2. Remove-Item -Recurse -Force src
3. Extract this zip into my-site
4. npm install          <-- REQUIRED THIS TIME, a new package was added
5. npm run dev          ->  http://localhost:4321

Publish:  git add .  /  git commit -m "Full site build"  /  git push


WHAT IS NEW
-----------
* The workflow section is now drawn in code, not an image. Five department
  cards start scattered with late tasks and tangled connections. When it
  scrolls into view an AI core appears and transforms each card in turn:
  connections straighten, tasks tick off, badges go from "2 late" to "clear".
  Runs on its own, no dragging. Honours prefers-reduced-motion.
  -> src/components/WorkflowShift.astro

* Latest is a real page at /latest, not an anchor on the home page.

* /ai-basics and /deep-dives are real pages with their own content,
  reading paths, topic chips and FAQs.

* 14 articles, 8 of them new, each with its own purpose-drawn illustration.
  No stock imagery and no raster upscaling anywhere.

* Real content on About, Contact, Advertise, Editorial Policy, Write for Us
  and the three legal pages.

* Working site search at /search, filtering in the browser with no server.

* SEO: canonical URLs, Open Graph, Twitter cards, JSON-LD (Organization,
  WebSite, Article, CollectionPage, FAQPage), sitemap, robots.txt,
  breadcrumbs, and a documented keyword map in SEO-MAP.md.


SITE STRUCTURE
--------------
/                      Home
/latest                Every article, newest first
/ai-basics             Beginner hub: start here, fundamentals, concepts, FAQ
/deep-dives            Technical hub: featured, library, topics, method
/articles/<slug>       14 articles
/about /contact /advertise /editorial-policy /write-for-us
/privacy-policy /terms-of-use /cookie-policy /affiliate-disclosure
/search                Client-side search (noindex)


PUBLISHING AN ARTICLE
---------------------
Drop a .md file into src/pages/articles/ with this frontmatter:

    ---
    layout: ../../layouts/Article.astro
    title: "..."
    description: "..."
    cluster: "AI Basics"        # or "Deep Dives" or "Analysis"
    topic: "AI Basics"
    date: "2026-08-09"
    readingTime: "8 min read"
    image: "/img/art/your-slug.svg"
    keyword: "primary keyword"
    keywords: "secondary, keywords, here"
    ---

It appears on the home page, /latest and its cluster hub automatically.
src/lib/posts.js is the single place that knows about articles.


ILLUSTRATIONS
-------------
public/img/art/*.svg   one per article, vector, sharp at any size
public/img/b1..b3.svg  AI Basics row thumbnails
public/img/newsletter.svg, footer-net.svg, favicon.svg
public/logo.png, logo-on-dark.png   your supplied logo


BEFORE GOING LIVE
-----------------
See the checklist at the bottom of SEO-MAP.md. The important ones:
  - real domain in astro.config.mjs and public/robots.txt
  - replace every example.com email address
  - legal pages reviewed by a lawyer
  - newsletter form action pointed at your email provider
  - real social URLs in src/data/site.js

# Content guide

How to write and add pages on Thinking Gravity. Read this before you publish
anything new. For fonts and sizes, see TYPOGRAPHY.md.

## Which section a page belongs to

| The page helps the reader… | Section | Address |
|---|---|---|
| understand something | **Learn** | /articles/ |
| do something | **Use AI** | /use-ai/ |
| choose a tool, model or company | **Best Picks** | /best/ |
| know what changed | **AI News** | /news/ |

- One article belongs to one section.
- Every article links to at least one page in another section.

## Rules for every page

- **Byline.** Every article has the byline "By Parsa Abbasi", linked to /about/.
  The layouts add it for you, with the "How we check our articles" link beside it.
  Don't type it into the page.
- **One main keyword per page.** Put it in `keyword:`. No two pages share the
  same one. Search the other pages' `keyword:` lines before you choose.
- **Answer first.** Answer the main question in the first two sentences.
- **Sources.** Link to the original source for every fact and number: the
  study, the vendor's own page or the official report. Don't link to a page
  that only repeats it.
- **Dates.** The updated date on the page and in the structured data must
  match. Both come from the same field, so change `updated:` and nothing else.
  Change it only when the content really changed, not for a typo or a new link.
- **Internal links end with a slash.** Write `/use-ai/work/`, not `/use-ai/work`.
  The canonical tags and the sitemap use the same form. The dev server shows a
  404 for an address without the slash, so a wrong link is easy to spot.
- **No year in a URL.** Write `/best/best-large-language-models/`, not
  `/best/best-large-language-models-2026/`.
- **Writing.** British spelling. Short, plain sentences. No dashes as
  punctuation. Don't invent facts.

## Best Picks pages

Every Best Picks page:

- says how the picks were chosen (`method:`)
- says when they were checked (`checked:`)
- says who each pick suits and gives one downside for each
- discloses any payment or client relationship

Before we publish the first list of named companies, check it against the
About page. Only include companies we can verify.

## How to add a page

### Learn: an explainer

1. Add a Markdown file to `src/pages/articles/`. The file name becomes the
   address: `what-is-x.md` is `/articles/what-is-x/`.
2. Copy the top block (frontmatter) from an existing article and fill in
   every field: `layout`, `title`, `short` (the name in the breadcrumb),
   `description`, `cluster`, `topic` (Beginner, Deeper or Essential skills),
   `date`, `readingTime`, `image`, `keyword`, `keywords`, `takeaways` and `faq`.
   Add `updated` only when you change it later.
3. Give it a "Put it into practice" link: add one line for its file name to
   `src/data/practice.js`, pointing to a page in another section.
4. Add its file name to one of the three groups (`slugs`) at the top of
   `src/pages/learn.astro`, or it won't show on the Learn page.
5. Read next, search and the sitemap pick it up on their own.

### Use AI: a guide

1. Copy one of the guides in `src/pages/use-ai/`, for example `hr.astro`, and
   change its `title`, `description`, `keywords`, `heading`, `lede`, `image`,
   `sections` and text.
2. List it in `src/data/workflow.js`: in `departments` for a job (like HR or
   Finance), or in `practical` for a goal (like Learn Faster). This puts it on
   the Use AI page.
3. Add its picture to `guideCovers` in `src/data/illustrations.js`.
4. Search and the sitemap pick it up on their own.

### Best Picks: a list or a comparison

1. Add a Markdown file to `src/pages/best/`. Copy the top block from
   `best-large-language-models.md` and fill in every field, including
   `group` (tools, models or companies), `method`, `checked`, `criteria`,
   `entries` and `excluded`.
2. Follow the Best Picks rules above.
3. The Best Picks page, search and the sitemap pick it up on their own.

### AI News: a news story

1. Add a Markdown file to `src/pages/news/`. Copy the top block from an
   existing story. Fill in `source` and `sourceName` with the original report.
2. The AI News page, search and the sitemap pick it up on their own.

## Before you publish

- Run `npx astro build`. It must pass.
- Open the page on the dev server at 375px and 1280px wide.
- Click every link on the page.

# Typography

Thinking Gravity uses two fonts. Headings are in **Caprasimo**. Everything else is in **Figtree**. Use this file for every new page, component and picture.

## Fonts

- The fonts are hosted on the site itself, from `@fontsource/caprasimo` (400) and `@fontsource/figtree` (400, 400 italic, 600, 700).
- `src/components/Fonts.astro` loads only the Latin and Latin Extended files, with `font-display: swap`.
- It preloads Caprasimo 400 and Figtree 400.
- It also defines stand-in fonts (Arial and Georgia, resized to match), so text moves less when the real fonts arrive.
- Don't add Google Fonts or any other font.

## Names and sizes

They are defined in `src/layouts/Layout.astro`. Always use these names. Never write a font name or a size by hand in a component.

| Variable | Value |
|---|---|
| `--font-head` | Caprasimo |
| `--font-body` | Figtree |
| `--font-code` | monospace, only for real code and copyable prompts |
| `--fs-home` | clamp(2.5rem, 1.37rem + 4.83vw, 4.75rem) |
| `--fs-page` | clamp(2.125rem, 1.43rem + 2.95vw, 3.5rem) |
| `--fs-article` | clamp(1.9375rem, 1.4rem + 2.28vw, 3rem) |
| `--fs-h2` | clamp(1.625rem, 1.31rem + 1.34vw, 2.25rem) |
| `--fs-h3` | clamp(1.3125rem, 1.19rem + 0.54vw, 1.5625rem) |
| `--fs-h4` | 1.1875rem |
| `--fs-read` | 1.1875rem |
| `--fs-body` | 1.125rem |
| `--fs-ui` | 1.0625rem (menus, buttons, tables) |
| `--fs-label` | 1rem |
| `--fs-small` | 0.9375rem |

## Which style goes where

| Where | Font | Size | Line height |
|---|---|---|---|
| Homepage heading | Caprasimo | `--fs-home` | 1.02 |
| Page heading and big homepage section headings | Caprasimo | `--fs-page` | 1.06 |
| Article title | Caprasimo | `--fs-article` | 1.1 |
| H2 | Caprasimo | `--fs-h2` | 1.16 |
| H3 and card titles | Caprasimo | `--fs-h3` | 1.24 |
| H4 | Figtree 700 | `--fs-h4` | 1.35 |
| Article text | Figtree | `--fs-read` | 1.7 |
| Other text | Figtree | `--fs-body` | 1.6 |
| Menu and buttons | Figtree 600 | `--fs-ui` | 1.3 |
| Labels | Figtree 600 | `--fs-label` | 1.3 |
| Tables | Figtree 400, header row 700 | `--fs-ui` | 1.5 |
| Dates, captions, breadcrumbs, footer | Figtree | `--fs-small` | 1.5 |

The site name next to the umbrella, and large numbers such as the test score, are also set in Caprasimo.

## Rules for Caprasimo

- Use weight 400 only, in normal style, with `font-synthesis: none`. Never make it bold or italic.
- Never use it below 19px.
- Never use it for paragraphs, buttons, menus, form fields or tables.
- Large headings get `letter-spacing: -0.01em`. H3 gets 0.
- Headings get `text-wrap: balance`.
- Don't write headings in capitals.
- Use curly apostrophes and quotation marks in headings: ’ “ ”.
- Don't put `<em>` or `<i>` inside a heading. The whole heading uses one style.

## Other rules

- Labels use Figtree 600 in sentence case: no capitals, no wide letter spacing, no typewriter font.
- Italics are fine in body text, in Figtree.
- No text is smaller than `--fs-small` (15px). The only exception is text that is part of a picture, such as the sign in the maze or the words round the AI seal.
- If text gets crowded, let it wrap or give its box more space. Don't make it smaller, and don't cut words off.

## Pictures

- An SVG shown with `<img>` can't use the page's fonts.
- The charts in `public/img/illustrations/charts/` carry their own small copies of Caprasimo (titles) and Figtree (everything else), containing only the letters each chart uses.
- When you add or edit a chart, embed the fonts the same way. Otherwise it falls back to a system font.

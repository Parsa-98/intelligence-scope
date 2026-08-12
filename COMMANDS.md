# Intelligence Scope — command sheet

Run everything below in a terminal opened inside your `my-site` folder. On
Windows that is PowerShell in VS Code. On a Mac it is Terminal. The commands
themselves are the same on both.

**On a Mac**, use `studio.command` and `dev.command` where this sheet says
`studio.bat`. Everything else is identical. Moving between machines is covered
in `MOVING-TO-A-MAC.md`.

---

## 0. The easy way, Studio

Double-click `studio.bat` in this folder, or `studio.command` on a Mac. A window opens and your browser goes
to `localhost:4400`.

From there, **Add articles** takes both the zip packages and loose `.md` files,
in any mix, as many at once as you like. It files each one where it belongs and
tells you what it did. You can also edit any article's title, description,
takeaways, questions or body in a form, see the house checks on what you wrote,
and publish with one button. You never need to extract a zip by hand again.

It edits the real files, so keep `npm run dev` running in a terminal and
`localhost:4321` updates as you save.

Everything below still works and is what Studio runs underneath.

---

## Every time: work on the site

```powershell
npm run dev
```

Opens the site at `localhost:4321`. Leave it running while you work, it reloads
as you save. `Ctrl + C` stops it.

Open a **second** terminal for git commands, so the dev server keeps running in
the first one.

---

## Every time: publish

```powershell
git add -A
git commit -m "what you changed"
git push
```

These three, in this order, always. Netlify rebuilds within about a minute.
Check **Deploys** in Netlify and look for **Published**.

---

## 1. Add an article

Create one `.md` file in the right folder. The file name becomes the URL.

| Writing | Folder | Lands on |
|---|---|---|
| Explainer | `src/pages/articles/` | AI Basics or Deep Dives |
| News piece | `src/pages/news/` | AI News |
| Roundup or listicle | `src/pages/best/` | Best AI |
| Head to head | `src/pages/compare/` | Best AI |

Copy the template for that type out of `PUBLISHING.md`, fill it in, check it at
`localhost:4321`, then publish:

```powershell
git add -A
git commit -m "Add: best AI writing tools"
git push
```

Nothing else to update. Hub pages, the homepage, the contents list and the
sitemap all rebuild themselves.

---

## 2. Change the design

Same three publish commands. The design lives in these files.

| To change | Edit |
|---|---|
| Colours, fonts, spacing | `src/layouts/Layout.astro` |
| Nav and footer links | `src/data/site.js` |
| Homepage sections | `src/pages/index.astro` |
| Article page layout | `src/layouts/Article.astro` |

```powershell
npm run dev
git add -A
git commit -m "Update: header spacing"
git push
```

---

## 3. Apply an update sent to you as a zip

**The easy way.** Stop the dev server with `Ctrl + C`, download the zip, then
double-click `update-site.bat` in this folder. It finds the newest zip in your
Downloads, copies everything in, and tells you what it did. No typing.

**By hand, if you prefer.** Stop the dev server first, then inside `my-site`:

```powershell
$zip = Get-ChildItem "$HOME\Downloads\intelligence-scope*.zip" |
       Sort-Object LastWriteTime -Descending | Select-Object -First 1
$tmp = "$env:TEMP\is-update"
Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
Expand-Archive -LiteralPath $zip.FullName -DestinationPath $tmp -Force
$cfg = Get-ChildItem $tmp -Recurse -Filter "astro.config.mjs" | Select-Object -First 1
Copy-Item "$($cfg.Directory.FullName)\*" -Destination . -Recurse -Force
Remove-Item $tmp -Recurse -Force
```

Then `npm run dev` to check, then the three publish commands.

---

## 4. Check before you push

```powershell
npm run build
```

Builds the site the way Netlify will. If this passes locally, the deploy passes.
Worth running any time you have changed more than text.

---

## 5. When something goes wrong

| Problem | Fix |
|---|---|
| Terminal looks frozen | It is the dev server. That is normal. Open a second terminal. |
| Port already in use | `Ctrl + C` in the other terminal, or `npm run dev -- --port 4322` |
| You broke a file and want it back | `git checkout -- path/to/file` |
| Undo everything uncommitted | `git reset --hard` (this deletes unsaved changes) |
| Netlify deploy failed | Run `npm run build` locally. The same error appears, with a line number. |
| Not sure what you changed | `git status` |

---

## Longer references

- `PUBLISHING.md` — article templates and what every field does
- `CHANGES.txt` — what changed and when
- `SEO-MAP.md` — the keyword map and what each page targets

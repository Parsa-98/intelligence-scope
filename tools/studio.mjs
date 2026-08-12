/**
 * Intelligence Scope Studio
 *
 * A small local editor for the site. It reads and writes the same markdown
 * files Astro reads, so anything saved here shows up on localhost:4321 a second
 * later, and gets published by the same git commands as everything else.
 *
 * Run:  node tools/studio.mjs        (or double-click studio.bat)
 * Open: http://localhost:4400
 *
 * No dependencies. Everything below uses Node's own modules, so there is
 * nothing to install and nothing to keep up to date.
 */

import http from "node:http";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import { execFile, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(HERE, "..");
const PAGES = path.join(SITE, "src", "pages");
const PORT = 4400;

/* ------------------------------------------------------------------ sections
   One place that knows where each kind of article lives and what settings it
   needs. Adding a section later means adding one entry here. */
const SECTIONS = {
  "AI Basics": {
    dir: "articles",
    layout: "../../layouts/Article.astro",
    extra: { cluster: "AI Basics", topic: "AI Basics" },
    urlBase: "/articles/",
    hub: "/ai-basics",
    imageDir: "/img/art/",
  },
  "Deep Dives": {
    dir: "articles",
    layout: "../../layouts/Article.astro",
    extra: { cluster: "Deep Dives", topic: "Deep Dives" },
    urlBase: "/articles/",
    hub: "/deep-dives",
    imageDir: "/img/art/",
  },
  "AI News": {
    dir: "news",
    layout: "../../layouts/News.astro",
    extra: { topic: "Models" },
    urlBase: "/news/",
    hub: "/news",
    imageDir: "/img/news/",
  },
  "Best AI": {
    dir: "best",
    layout: "../../layouts/Roundup.astro",
    extra: {},
    urlBase: "/best/",
    hub: "/best",
    imageDir: "/img/best/",
  },
  "Head to head": {
    dir: "compare",
    layout: "../../layouts/Comparison.astro",
    extra: {},
    urlBase: "/compare/",
    hub: "/best",
    imageDir: "/img/best/",
  },
};

/* ------------------------------------------------------------------ helpers */

const send = (res, code, body, type = "application/json") => {
  res.writeHead(code, {
    "Content-Type": type + (type.startsWith("text") || type.includes("json") ? "; charset=utf-8" : ""),
    "Cache-Control": "no-store",
  });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let d = "";
    req.on("data", (c) => {
      d += c;
      if (d.length > 8e6) reject(new Error("too big"));
    });
    req.on("end", () => {
      try {
        resolve(d ? JSON.parse(d) : {});
      } catch (e) {
        reject(e);
      }
    });
  });

/** Never write outside src/pages, and never to anything but a .md file. */
function safePath(rel) {
  const p = path.resolve(PAGES, rel);
  if (!p.startsWith(PAGES + path.sep)) throw new Error("path outside the pages folder");
  if (!p.endsWith(".md")) throw new Error("not a markdown file");
  return p;
}

function splitFile(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { fm: "", body: raw, ok: false };
  return { fm: m[1], body: m[2], ok: true };
}

/* Read a top level scalar out of the settings block without a YAML library.
   Only used for display and for surgical edits, so the rest of the block is
   never rewritten and complex fields such as entries survive untouched. */
function scalar(fm, key) {
  const re = new RegExp("^" + key + ':\\s*"([\\s\\S]*?)"\\s*$', "m");
  const m = fm.match(re);
  if (m) return m[1];
  const re2 = new RegExp("^" + key + ":\\s*(.+?)\\s*$", "m");
  const m2 = fm.match(re2);
  return m2 ? m2[1] : "";
}

function setScalar(fm, key, value) {
  const line = `${key}: "${String(value).replace(/"/g, "'")}"`;
  const re = new RegExp("^" + key + ":.*$", "m");
  if (re.test(fm)) return fm.replace(re, line);
  return fm.trimEnd() + "\n" + line;
}

/** Grab a block like takeaways: or faq: up to the next top level key. */
function blockOf(fm, key) {
  const lines = fm.split("\n");
  const start = lines.findIndex((l) => l.startsWith(key + ":"));
  if (start === -1) return null;
  let end = start + 1;
  while (end < lines.length && (lines[end].startsWith(" ") || lines[end].startsWith("-") || lines[end].trim() === "")) end++;
  return { start, end, lines: lines.slice(start, end) };
}

function parseTakeaways(fm) {
  const b = blockOf(fm, "takeaways");
  if (!b) return [];
  return b.lines
    .slice(1)
    .map((l) => l.match(/^\s*-\s*"?([\s\S]*?)"?\s*$/))
    .filter(Boolean)
    .map((m) => m[1])
    .filter((s) => s.length);
}

function parseFaq(fm) {
  const b = blockOf(fm, "faq");
  if (!b) return [];
  const out = [];
  for (const l of b.lines.slice(1)) {
    const q = l.match(/^\s*-\s*q:\s*"?([\s\S]*?)"?\s*$/);
    const a = l.match(/^\s*a:\s*"?([\s\S]*?)"?\s*$/);
    if (q) out.push({ q: q[1], a: "" });
    else if (a && out.length) out[out.length - 1].a = a[1];
  }
  return out;
}

const q = (s) => `"${String(s).replace(/"/g, "'").replace(/\r?\n/g, " ").trim()}"`;

function replaceBlock(fm, key, newLines) {
  const lines = fm.split("\n");
  const b = blockOf(fm, key);
  if (!b) return fm.trimEnd() + "\n" + newLines.join("\n");
  return [...lines.slice(0, b.start), ...newLines, ...lines.slice(b.end)].join("\n");
}

/* ------------------------------------------------------------------ checks
   The same house rules the audit scripts enforce, run as you type so a problem
   is visible before it reaches the site rather than after. */
function houseChecks(raw, rel) {
  const { fm, body, ok } = splitFile(raw);
  const out = [];
  const add = (level, msg) => out.push({ level, msg });

  if (!ok) {
    add("error", "The settings block is broken. It needs three dashes on their own line at the top and again after the settings.");
    return out;
  }
  const title = scalar(fm, "title");
  const desc = scalar(fm, "description");
  const date = scalar(fm, "date");
  const image = scalar(fm, "image");

  if (!title) add("error", "No title.");
  if (title.includes(":")) add("warn", "The title has a colon in it. House style avoids those.");
  if (title && title.split(/\s+/).length < 5) add("warn", "The title is very short. Six to twelve words reads best.");
  if (!desc) add("error", "No description. This is what Google shows.");
  if (desc.length > 165) add("warn", `Description is ${desc.length} characters. Google cuts it around 160.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) add("error", "Date must look like 2026-08-16, in quotes.");

  const tk = parseTakeaways(fm);
  const faq = parseFaq(fm);
  if (tk.length < 4) add("warn", `Only ${tk.length} takeaways. Every article on the site has four or five.`);
  if (faq.length < 4) add("warn", `Only ${faq.length} FAQ answers. Every article on the site has four or five.`);
  if (faq.some((f) => !f.a.trim())) add("warn", "One of the FAQ questions has no answer.");

  if (raw.includes("\u2014")) add("error", "There is an em dash in this file. House style uses commas and full stops.");
  for (const w of ["delve", "unlock", "landscape", "realm", "seamless", "game changer", "in today's fast"])
    if (body.toLowerCase().includes(w)) add("warn", `The word "${w}" is on the banned list.`);

  if (!/\|\s*-{2,}/.test(body) && !/\|---/.test(body)) add("warn", "No table. Every article on the site has at least one.");

  const h2 = (body.match(/^## /gm) || []).length;
  if (h2 < 3) add("warn", `Only ${h2} sections. The contents list needs more than two to appear.`);

  const internal = (body.match(/\]\(\//g) || []).length;
  const external = (body.match(/\]\(https?:\/\//g) || []).length;
  if (internal > 3) add("warn", `${internal} internal links. House rule is two or three.`);
  if (external > 3) add("warn", `${external} external links. House rule is two or three.`);
  if (external === 0) add("warn", "No external link. Two or three primary sources is the house pattern.");

  if (image) {
    const p = path.join(SITE, "public", image.replace(/^\//, ""));
    if (!fs.existsSync(p)) add("warn", `The picture ${image} does not exist yet. The page still works and falls back to the site default.`);
  }

  const figs = body.match(/<img src="\/img\/charts\/[^"]+"/g) || [];
  for (const f of figs) {
    const src = f.match(/"([^"]+)"/)[1];
    if (!fs.existsSync(path.join(SITE, "public", src.replace(/^\//, ""))))
      add("error", `The chart ${src} is referenced but missing, so it will show as a broken image.`);
  }
  return out;
}


/* ------------------------------------------------------------------ zip
   A zip file is a list of entries followed by a directory of where they are.
   Node can inflate the compressed bytes, so reading one takes a page of code
   and no package. Only the two compression methods actually used by zip tools
   are handled: stored and deflate. */
import zlib from "node:zlib";

function readZip(buf) {
  // the end of central directory record, found by scanning back for its mark
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0 && i > buf.length - 66000; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd === -1) throw new Error("that does not look like a zip file");

  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const out = [];

  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("the zip directory is damaged");
    const method = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const localAt = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith("/")) continue;
    if (buf.readUInt32LE(localAt) !== 0x04034b50) throw new Error("the zip is damaged at " + name);
    const lNameLen = buf.readUInt16LE(localAt + 26);
    const lExtraLen = buf.readUInt16LE(localAt + 28);
    const start = localAt + 30 + lNameLen + lExtraLen;
    const raw = buf.subarray(start, start + compSize);
    let data;
    if (method === 0) data = Buffer.from(raw);
    else if (method === 8) data = zlib.inflateRawSync(raw);
    else throw new Error("unsupported compression in " + name);
    out.push({ name, data });
  }
  return out;
}

/* Take the files out of a package and put each one where it belongs. Only
   three kinds of file are ever written, and everything else is reported as
   skipped rather than quietly dropped. */
const IMG = new Set([".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);

function importPackage(buf) {
  const entries = readZip(buf);
  const written = { articles: [], images: [], layouts: [] };
  const skipped = [];

  for (const e of entries) {
    const clean = e.name.replace(/\\/g, "/").replace(/^\.\//, "");
    if (clean.includes("..")) { skipped.push(clean); continue; }

    const mPage = clean.match(/(?:^|\/)src\/pages\/([A-Za-z0-9._\/-]+\.md)$/);
    const mImg = clean.match(/(?:^|\/)public\/(img\/[A-Za-z0-9._\/-]+)$/);
    const mLay = clean.match(/(?:^|\/)src\/layouts\/([A-Za-z0-9._-]+\.astro)$/);

    if (mPage) {
      const rel = mPage[1];
      const abs = safePath(rel);
      const existed = fs.existsSync(abs);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, e.data);
      const { fm } = splitFile(e.data.toString("utf8"));
      written.articles.push({ rel, title: scalar(fm, "title"), replaced: existed });
    } else if (mImg && IMG.has(path.extname(mImg[1]).toLowerCase())) {
      const abs = path.resolve(SITE, "public", mImg[1]);
      if (!abs.startsWith(path.join(SITE, "public") + path.sep)) { skipped.push(clean); continue; }
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, e.data);
      written.images.push(mImg[1]);
    } else if (mLay) {
      const abs = path.resolve(SITE, "src", "layouts", mLay[1]);
      fs.writeFileSync(abs, e.data);
      written.layouts.push(mLay[1]);
    } else {
      skipped.push(clean);
    }
  }
  if (!written.articles.length && !written.images.length && !written.layouts.length)
    throw new Error("nothing in that zip belonged to this site. Are you sure it is one of the article packages?");
  return { written, skipped };
}

/* ------------------------------------------------------------------ listing */
function listArticles() {
  const out = [];
  for (const [section, cfg] of Object.entries(SECTIONS)) {
    const dir = path.join(PAGES, cfg.dir);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
      const rel = `${cfg.dir}/${f}`;
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { fm, body } = splitFile(raw);
      const cluster = scalar(fm, "cluster");
      // articles/ holds two sections, so cluster decides which one this is
      if (cfg.dir === "articles" && cluster && cluster !== section) continue;
      if (cfg.dir === "articles" && !cluster && section !== "Deep Dives") continue;
      out.push({
        rel,
        section,
        slug: f.replace(/\.md$/, ""),
        url: cfg.urlBase + f.replace(/\.md$/, ""),
        title: scalar(fm, "title"),
        description: scalar(fm, "description"),
        date: scalar(fm, "date"),
        updated: scalar(fm, "updated"),
        draft: /^draft:\s*true/m.test(fm),
        words: body.split(/\s+/).filter(Boolean).length,
        problems: houseChecks(raw, rel).filter((c) => c.level === "error").length,
        warnings: houseChecks(raw, rel).filter((c) => c.level === "warn").length,
      });
    }
  }
  out.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return out;
}

/* ------------------------------------------------------------------ create */
function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/['"’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

function buildNew({ section, title, markdown, slug, replace }) {
  const cfg = SECTIONS[section];
  if (!cfg) throw new Error("unknown section");
  const name = slugify(slug || title);
  if (!name) throw new Error("cannot work out a file name from that title");
  const rel = `${cfg.dir}/${name}.md`;
  const abs = safePath(rel);
  const existed = fs.existsSync(abs);
  if (existed && !replace)
    throw new Error(`${rel} already exists. Pick a different title, or tick replace to overwrite it.`);

  let raw = (markdown || "").trim();
  const has = /^---\r?\n/.test(raw);

  if (has) {
    // A file that already carries its settings: correct the ones that decide
    // where it files itself, and leave everything else exactly as written.
    let { fm, body } = splitFile(raw);
    fm = setScalar(fm, "layout", cfg.layout).replace(/^layout: "(.*)"$/m, "layout: $1");
    for (const [k, v] of Object.entries(cfg.extra)) if (!scalar(fm, k)) fm = setScalar(fm, k, v);
    if (!scalar(fm, "title")) fm = setScalar(fm, "title", title || name);
    if (!scalar(fm, "date")) fm = setScalar(fm, "date", new Date().toISOString().slice(0, 10));
    if (!scalar(fm, "image")) fm = setScalar(fm, "image", cfg.imageDir + name + ".svg");
    raw = `---\n${fm}\n---\n${body}`;
    if (!raw.endsWith("\n")) raw += "\n";   // keep files ending the way they arrived
  } else {
    const today = new Date().toISOString().slice(0, 10);
    const extra = Object.entries(cfg.extra).map(([k, v]) => `${k}: "${v}"`).join("\n");
    raw =
      `---\nlayout: ${cfg.layout}\ntitle: ${q(title || name)}\n` +
      `description: "Write one or two sentences. This is what Google shows."\n` +
      (extra ? extra + "\n" : "") +
      `date: "${today}"\nreadingTime: "8 min read"\nimage: "${cfg.imageDir}${name}.svg"\n` +
      `keyword: ""\nkeywords: ""\n` +
      `takeaways:\n  - "First takeaway."\n  - "Second takeaway."\n  - "Third takeaway."\n  - "Fourth takeaway."\n` +
      `faq:\n  - q: "First question?"\n    a: "Answer."\n  - q: "Second question?"\n    a: "Answer."\n` +
      `  - q: "Third question?"\n    a: "Answer."\n  - q: "Fourth question?"\n    a: "Answer."\n---\n\n` +
      (raw || "Opening paragraph.\n\n## First section\n\nText.\n");
  }
  fs.writeFileSync(abs, raw, "utf8");
  return { rel, url: cfg.urlBase + name, replaced: existed };
}

/* ------------------------------------------------------------------ preview
   The preview at 4321 is a second program, npm run dev, and forgetting to
   start it is the single most confusing thing about this setup: Studio works,
   the site does not, and nothing says why. So Studio starts it, watches it,
   and shows what it printed. */
const DEV_PORT = 4321;
let devProc = null;          // set only when this Studio started it
let devLog = [];             // what npm printed, newest last
const note = (s) => {
  for (let line of String(s).split(/\r?\n/)) {
    if (!line.trim()) continue;
    line = line.replace(/\u001b\[[0-9;]*m/g, "");        // colour codes
    // Astro reports some things as a line of JSON. Show the sentence in it,
    // not the wrapper, because this pane is read by a person.
    const t = line.trim();
    if (t.startsWith("{") && t.endsWith("}")) {
      try { const o = JSON.parse(t); if (o && o.message) line = o.message; } catch { /* leave it as it came */ }
    }
    for (const part of line.split(/\r?\n/)) if (part.trim()) devLog.push(part.replace(/\s+$/, ""));
  }
  if (devLog.length > 300) devLog = devLog.slice(-300);
};

/* Ask the port, not the page. Fetching / would make Astro compile the homepage
   on the spot, which on a cold start takes longer than any sensible timeout and
   made a perfectly healthy preview look dead. A socket that opens is proof
   enough that something is listening. */
function probeDev() {
  return new Promise((resolve) => {
    const s = net.connect({ host: "127.0.0.1", port: DEV_PORT });
    const done = (v) => { s.destroy(); resolve(v); };
    s.setTimeout(800);
    s.on("connect", () => done(true));
    s.on("timeout", () => done(false));
    s.on("error", () => done(false));
  });
}

function startDev() {
  if (devProc) return { already: true };
  devLog = [];
  note("Starting the preview. The first run installs packages and takes a minute.");
  try {
    devProc = spawn("npm", ["run", "dev"], {
      cwd: SITE,
      shell: process.platform === "win32",   // npm is npm.cmd on Windows
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (e) {
    note("Could not start it: " + (e.message || e));
    note("That normally means Node is not installed. nodejs.org, the LTS button.");
    devProc = null;
    return { error: true };
  }
  devProc.stdout.on("data", (b) => note(b.toString()));
  devProc.stderr.on("data", (b) => note(b.toString()));
  devProc.on("error", (e) => {
    note("Could not start it: " + (e.message || e));
    note("That normally means Node is not installed. nodejs.org, the LTS button.");
    devProc = null;
  });
  /* Astro hands the dev server off to a background process and then exits, so
     the command finishing is not the server stopping. Ask the port before
     saying anything, or a working preview gets reported as dead. */
  devProc.on("exit", async (code) => {
    devProc = null;
    const up = await probeDev();
    if (up) note("Ready. The preview is running at http://localhost:" + DEV_PORT);
    else if (code) note(`It did not start. Error code ${code}. The lines above say why.`);
    else note("The preview stopped.");
  });
  return { started: true };
}

function stopDev() {
  if (devProc) {
    const pid = devProc.pid;
    if (process.platform === "win32") execFile("taskkill", ["/pid", String(pid), "/t", "/f"], () => {});
    else { try { devProc.kill(); } catch {} }
    devProc = null;
  }
  // and the background one Astro left behind
  execFile(process.platform === "win32" ? "npx.cmd" : "npx", ["astro", "dev", "stop"],
    { cwd: SITE, shell: process.platform === "win32" }, () => {});
  note("Stopping.");
  return { stopped: true };
}

/* Closing Studio deliberately does not stop the preview. Astro's dev server is
   built to keep running on its own, Studio notices it on the next start and
   shows it as green, and killing something the user may have started by hand
   would be worse than leaving it. Stop it from the Preview screen. */

/* ------------------------------------------------------------------ git */
const git = (args) =>
  new Promise((resolve) => {
    execFile("git", args, { cwd: SITE, maxBuffer: 4e6 }, (err, stdout, stderr) =>
      resolve({ ok: !err, out: (stdout || "") + (stderr || "") })
    );
  });

/* ------------------------------------------------------------------ server */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return send(res, 200, fs.readFileSync(path.join(HERE, "studio.html")), "text/html");
    }

    if (url.pathname === "/api/list") return send(res, 200, { articles: listArticles(), sections: Object.keys(SECTIONS) });

    if (url.pathname === "/api/article") {
      const rel = url.searchParams.get("rel");
      const raw = fs.readFileSync(safePath(rel), "utf8");
      const { fm, body } = splitFile(raw);
      const known = ["layout", "title", "description", "cluster", "topic", "date", "updated", "readingTime", "image", "keyword", "keywords", "source", "sourceName", "checked", "draft"];
      const fields = Object.fromEntries(known.map((k) => [k, scalar(fm, k)]));
      // anything not shown as a field, kept verbatim so complex settings survive
      const restLines = fm.split("\n").filter((l) => {
        const k = (l.match(/^([a-zA-Z]+):/) || [])[1];
        if (!k) return true;
        return !known.includes(k) && k !== "takeaways" && k !== "faq";
      });
      let rest = restLines.join("\n");
      for (const k of ["takeaways", "faq"]) {
        const b = blockOf(rest, k);
        if (b) rest = replaceBlock(rest, k, []);
      }
      return send(res, 200, {
        rel, fields, rest: rest.replace(/\n{3,}/g, "\n\n").trim(),
        takeaways: parseTakeaways(fm), faq: parseFaq(fm), body,
        checks: houseChecks(raw, rel),
      });
    }

    if (url.pathname === "/api/save" && req.method === "POST") {
      const d = await readBody(req);
      const abs = safePath(d.rel);
      let { fm } = splitFile(fs.readFileSync(abs, "utf8"));
      for (const [k, v] of Object.entries(d.fields || {})) {
        if (v === "" && !scalar(fm, k)) continue;
        if (k === "layout") continue;
        fm = setScalar(fm, k, v);
      }
      if (Array.isArray(d.takeaways))
        fm = replaceBlock(fm, "takeaways", ["takeaways:", ...d.takeaways.filter((t) => t.trim()).map((t) => "  - " + q(t))]);
      if (Array.isArray(d.faq))
        fm = replaceBlock(fm, "faq", ["faq:", ...d.faq.filter((f) => f.q.trim()).flatMap((f) => ["  - q: " + q(f.q), "    a: " + q(f.a)])]);
      // the free text pane holding entries, criteria and anything else unusual
      if (typeof d.rest === "string") {
        const known = ["layout", "title", "description", "cluster", "topic", "date", "updated", "readingTime",
                       "image", "keyword", "keywords", "source", "sourceName", "checked", "draft", "takeaways", "faq"];
        const keptBlocks = [];
        for (const k of ["takeaways", "faq"]) {
          const b = blockOf(fm, k);
          if (b) keptBlocks.push(b.lines.join("\n"));
        }
        const keptScalars = fm.split("\n").filter((l) => {
          const k = (l.match(/^([a-zA-Z]+):/) || [])[1];
          return k && known.includes(k) && k !== "takeaways" && k !== "faq";
        });
        fm = [...keptScalars, d.rest.trim(), ...keptBlocks].filter(Boolean).join("\n");
      }
      const raw = `---\n${fm.trim()}\n---\n${d.body}`;
      fs.writeFileSync(abs, raw, "utf8");
      return send(res, 200, { ok: true, checks: houseChecks(raw, d.rel) });
    }

    if (url.pathname === "/api/import" && req.method === "POST") {
      const d = await readBody(req);
      const buf = Buffer.from(d.base64 || "", "base64");
      if (!buf.length) throw new Error("the file came through empty");
      const r = importPackage(buf);
      // work out where each new article can be previewed
      for (const a of r.written.articles) {
        const dir = a.rel.split("/")[0];
        const cfg = Object.values(SECTIONS).find((c) => c.dir === dir);
        a.url = (cfg ? cfg.urlBase : "/") + path.basename(a.rel, ".md");
      }
      return send(res, 200, { ok: true, ...r });
    }

    if (url.pathname === "/api/create" && req.method === "POST") {
      const d = await readBody(req);
      const made = buildNew(d);
      return send(res, 200, { ok: true, ...made });
    }

    if (url.pathname === "/api/trash" && req.method === "POST") {
      const d = await readBody(req);
      const abs = safePath(d.rel);
      const bin = path.join(SITE, "_removed");
      fs.mkdirSync(bin, { recursive: true });
      fs.renameSync(abs, path.join(bin, path.basename(abs)));
      return send(res, 200, { ok: true, movedTo: "_removed/" + path.basename(abs) });
    }



    /* Serve pictures from Studio itself, so a preview never depends on the
       dev server being up. Read only, and only from inside public/img. */
    if (url.pathname === "/api/img") {
      const rel = (url.searchParams.get("path") || "").replace(/^\//, "");
      const abs = path.resolve(SITE, "public", rel);
      if (!abs.startsWith(path.join(SITE, "public", "img") + path.sep) || !fs.existsSync(abs))
        return send(res, 404, { error: "no such picture" });
      const types = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
                      ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif" };
      return send(res, 200, fs.readFileSync(abs), types[path.extname(abs).toLowerCase()] || "application/octet-stream");
    }

    /* ---- pictures --------------------------------------------------- */
    if (url.pathname === "/api/upload-image" && req.method === "POST") {
      const d = await readBody(req);
      const folder = ({ "AI News": "news", "Best AI": "best", "Head to head": "best" })[d.section] || "art";
      const ext = (d.name || "").match(/\.(svg|png|jpe?g|webp|gif|avif)$/i);
      if (!ext) throw new Error("that is not a picture. Use svg, png, jpg or webp.");
      const clean = slugify((d.name || "picture").replace(/\.[^.]+$/, "")) + ext[0].toLowerCase();
      const rel = `/img/${folder}/${clean}`;
      const abs = path.resolve(SITE, "public", rel.replace(/^\//, ""));
      if (!abs.startsWith(path.join(SITE, "public") + path.sep)) throw new Error("bad path");
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, Buffer.from(d.base64 || "", "base64"));
      return send(res, 200, { ok: true, path: rel });
    }

    if (url.pathname === "/api/images") {
      const out = [];
      for (const f of ["art", "news", "best", "charts"]) {
        const dir = path.join(SITE, "public", "img", f);
        if (!fs.existsSync(dir)) continue;
        for (const n of fs.readdirSync(dir)) out.push("/img/" + f + "/" + n);
      }
      return send(res, 200, { images: out.sort() });
    }

    /* ---- going live -------------------------------------------------- */
    if (url.pathname === "/api/site") {
      const cfg = fs.readFileSync(path.join(SITE, "astro.config.mjs"), "utf8");
      const site = (cfg.match(/site:\s*['"]([^'"]+)['"]/) || [])[1] || "";
      const robotsPath = path.join(SITE, "public", "robots.txt");
      const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, "utf8") : "";
      if (req.method === "GET") return send(res, 200, { site, robots });

      const d = await readBody(req);
      let domain = String(d.site || "").trim().replace(/\/+$/, "");
      if (!/^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain))
        throw new Error("that does not look like a web address. It should look like https://yoursite.com");
      domain = domain.replace(/^http:/, "https:");
      fs.writeFileSync(path.join(SITE, "astro.config.mjs"),
        cfg.replace(/site:\s*['"][^'"]+['"]/, `site: '${domain}'`), "utf8");
      if (robots)
        fs.writeFileSync(robotsPath, robots.replace(/Sitemap:.*/i, `Sitemap: ${domain}/sitemap-index.xml`), "utf8");
      return send(res, 200, { ok: true, site: domain });
    }

    if (url.pathname === "/api/dev") {
      if (req.method === "GET") {
        const up = await probeDev();
        return send(res, 200, { running: up, ours: !!devProc, port: DEV_PORT, log: devLog.slice(-60) });
      }
      const d = await readBody(req);
      if (d.action === "stop") { stopDev(); return send(res, 200, { ok: true, running: false, log: devLog.slice(-60) }); }
      // Something may already be on 4321 from an earlier window. Do not start a
      // second one, it would only fail on the port and confuse things further.
      if (await probeDev()) return send(res, 200, { ok: true, running: true, ours: !!devProc, log: devLog.slice(-60) });
      const r = startDev();
      return send(res, 200, { ok: !r.error, ...r, log: devLog.slice(-60) });
    }

    if (url.pathname === "/api/git") {
      if (req.method === "GET") {
        const s = await git(["status", "--porcelain"]);
        const b = await git(["rev-parse", "--abbrev-ref", "HEAD"]);
        return send(res, 200, { changed: s.out.trim().split("\n").filter(Boolean), branch: b.out.trim() });
      }
      const d = await readBody(req);
      const msg = (d.message || "Update").replace(/["`$\\]/g, "").slice(0, 120);
      const steps = [];
      for (const args of [["add", "-A"], ["commit", "-m", msg], ["push"]]) {
        const r = await git(args);
        steps.push({ cmd: "git " + args.join(" "), ok: r.ok, out: r.out.trim() });
        if (!r.ok && args[0] !== "commit") break;
      }
      return send(res, 200, { steps });
    }

    return send(res, 404, { error: "not found" });
  } catch (e) {
    return send(res, 400, { error: String(e.message || e) });
  }
});

/* ------------------------------------------------------------------ startup
   The browser is opened by the server, not by the launcher, and only once the
   server is actually listening. Opening it first was the cause of the browser
   saying the site could not be reached: the page loaded before, or instead of,
   anything being there to answer it. */
const ADDRESS = "http://localhost:" + PORT;

function openBrowser(u) {
  if (process.env.STUDIO_NO_OPEN) return;
  const [cmd, args] =
    process.platform === "win32" ? ["cmd", ["/c", "start", "", u]] :
    process.platform === "darwin" ? ["open", [u]] :
    ["xdg-open", [u]];
  try { execFile(cmd, args, () => {}); } catch { /* no browser, no problem */ }
}

/* A missing src/pages means the launcher was run from somewhere that is not the
   site folder. Saying so now is kinder than an empty article list later. */
if (!fs.existsSync(PAGES)) {
  console.log("");
  console.log("  Studio cannot find the site.");
  console.log("  ---------------------------------------------");
  console.log("  It looked for:  " + PAGES);
  console.log("");
  console.log("  This usually means studio.bat is sitting somewhere other than");
  console.log("  your my-site folder, or the update was extracted into a folder");
  console.log("  inside it. Move it next to package.json and try again.");
  console.log("");
  process.exit(1);
}

server.on("error", (e) => {
  console.log("");
  if (e.code === "EADDRINUSE") {
    console.log("  Studio is already running.");
    console.log("  ---------------------------------------------");
    console.log("  Something is already using port " + PORT + ", which is almost");
    console.log("  always another Studio window you left open.");
    console.log("");
    console.log("  Opening the one that is already running.");
    console.log("  If that is not it, close every black window and start again.");
    openBrowser(ADDRESS);
  } else if (e.code === "EACCES") {
    console.log("  Windows blocked Studio from using port " + PORT + ".");
    console.log("  Allow it when the firewall box appears, and start again.");
  } else {
    console.log("  Studio could not start: " + (e.message || e));
  }
  console.log("");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("");
  console.log("  Intelligence Scope Studio");
  console.log("  ---------------------------------------------");
  console.log("  Open this in your browser:  " + ADDRESS);
  console.log("");
  console.log("  Editing here changes the real files, so keep");
  console.log("  npm run dev running in another terminal and");
  console.log("  localhost:4321 updates as you save.");
  console.log("");
  console.log("  Press Ctrl + C to stop.");
  console.log("");
  openBrowser(ADDRESS);
});

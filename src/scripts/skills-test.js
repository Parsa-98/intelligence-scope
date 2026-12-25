// The AI Skills Test in the browser: the screens and the round maze.
// Scoring and question picking are in src/lib/skills-test.js.
//
// What is kept on this device, and nothing is ever sent anywhere:
//   sessionStorage "tg-test-now"   the test in progress, so a reload doesn't lose it.
//                                  Gone when the tab is closed.
//   localStorage   "tg-test-seen"  the ids of knowledge questions already shown, so
//                                  the next try draws new ones. No answers.

import BANK from "../data/skills-test-bank.json";
import { ROUNDS, RING_LINES, TOPICS, LV, newTest, pts, grade } from "../lib/skills-test.js";

const $ = (s) => document.querySelector(s);
const panel = $("#panel");
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const store = (k, v, s = localStorage) => {
  try {
    if (v === undefined) return JSON.parse(s.getItem(k));
    v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v));
  } catch (e) {
    return null;
  }
};
const byId = Object.fromEntries(Object.values(BANK).flat().map((q) => [q.id, q]));

/* ---------- maze ---------- */
const R = [251, 193, 135, 77];
const W = [280, 222, 164, 106, 48];
const rad = (d) => (d * Math.PI) / 180;
const pt = (r, d) => [300 + r * Math.cos(rad(d)), 300 + r * Math.sin(rad(d))];
// one stepping stone per question: ten round each ring, alternating direction
const ST = [];
{
  let a = 90, d = 1;
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j < 10; j++) ST.push([R[k], a + d * 36 * j]);
    a += d * 324;
    d = -d;
  }
}
const pos = (t) => {
  if (t <= 0) return pt(251 + Math.min(1, -t) * 70, 90);
  if (t >= 39) return pt(77 * (1 - Math.min(1, t - 39)), ST[39][1]);
  const i = Math.floor(t), f = t - i, A = ST[i], B = ST[i + 1];
  return pt(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f);
};
const arc = (r, a, b) => {
  const [x, y] = pt(r, a), [u, v] = pt(r, b);
  return `M${x.toFixed(1)} ${y.toFixed(1)}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 1 : 0} ${u.toFixed(1)} ${v.toFixed(1)}`;
};
let hedges = "";
{
  const gate = [90, ST[9][1], ST[19][1], ST[29][1], ST[39][1]];
  W.forEach((r, k) => {
    const g = (((k === 4 ? 30 : 29) / r) * 180) / Math.PI;
    hedges += arc(r, gate[k] + g, gate[k] + 360 - g);
  });
  for (let k = 0; k < 4; k++) {
    const s = ST[k * 10][1], e = ST[k * 10 + 9][1], m = e + (e > s ? 18 : -18);
    const [x, y] = pt(W[k] - 4, m), [u, v] = pt(W[k + 1] + 4, m);
    hedges += `M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}`;
  }
}
$("#maze").innerHTML = `<svg viewBox="-6 -6 612 650" role="img" aria-label="A round hedge maze with four rings. The marker moves towards the centre as you answer."><defs>
<filter id="leaf" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".17" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .25  0 0 0 0 .05  1.9 1.2 0 0 -1.25"/><feComposite in2="d" operator="in" result="t"/><feMerge><feMergeNode in="d"/><feMergeNode in="t"/></feMerge></filter>
<radialGradient id="glow"><stop offset="0" stop-color="#ffe6b0"/><stop offset="1" stop-color="#ffe6b0" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="312" cy="318" rx="300" ry="296" fill="#c6d4aa" opacity=".35"/><circle cx="300" cy="300" r="284" fill="#f6e6c2"/><circle cx="300" cy="300" r="92" fill="url(#glow)"/>
<g id="lit" fill="none" stroke-width="27"></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="19"><path d="${hedges}" stroke="#143021" transform="translate(5 10)"/><path d="${hedges}" stroke="#234a20" transform="translate(2 5)"/><path d="${hedges}" stroke="#6a9a35" filter="url(#leaf)"/></g>
<g id="stones"></g><path id="trail" fill="none" stroke="#c98a1e" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/>
<g id="flag"><circle cx="300" cy="300" r="9" fill="#ffcf87" stroke="#07513f" stroke-width="2"/></g>
<g id="ball"><ellipse cx="3" cy="9" rx="14" ry="6" fill="#0003"/><circle r="14" fill="#c8372d"/><path d="M0-14V14M-14 0H14M-9.9-9.9 9.9 9.9M9.9-9.9-9.9 9.9" stroke="#ffe3cf" stroke-width="1.2"/><circle r="2.4" fill="#fff6df"/></g></svg>`;
const NS = "http://www.w3.org/2000/svg";
ST.forEach((s) => {
  const c = document.createElementNS(NS, "circle"), [x, y] = pt(...s);
  c.setAttribute("cx", x);
  c.setAttribute("cy", y);
  c.setAttribute("r", 3.4);
  $("#stones").append(c);
});

let cur = -1, raf;
function paint(t) {
  const [x, y] = pos(t);
  $("#ball").setAttribute("transform", `translate(${x} ${y}) rotate(${t * 70})`);
  let d = "";
  for (let k = -1; k < t; k += 0.2) {
    const p = pos(k);
    d += (d ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
  }
  $("#trail").setAttribute("d", d);
  [...$("#stones").children].forEach((c, i) => c.setAttribute("fill", i < t - 0.5 ? "#c98a1e" : "#c9b48a"));
}
function go(t) {
  cancelAnimationFrame(raf);
  const f = cur, s = performance.now(), D = still ? 0 : Math.min(1600, 450 + Math.abs(t - f) * 60);
  const step = (n) => {
    const p = D ? Math.min(1, (n - s) / D) : 1, e = 1 - Math.pow(1 - p, 3);
    cur = f + (t - f) * e;
    paint(cur);
    if (p < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}
function light(rs) {
  const g = $("#lit");
  g.innerHTML = "";
  if (!rs) return;
  const mx = [20, 20, 30, 30];
  rs.forEach((v, k) => {
    const p = v / mx[k];
    if (!p) return;
    const s = ST[k * 10][1], e = ST[k * 10 + 9][1];
    g.insertAdjacentHTML("beforeend", `<path d="${arc(R[k], s, s + (e - s) * p)}" stroke="#ffb84d" stroke-linecap="round" opacity=".85"/>`);
  });
}

/* ---------- screens ---------- */
let S = store("tg-test-now", undefined, sessionStorage);
const save = () => store("tg-test-now", S, sessionStorage);
const show = (h, focus) => {
  panel.innerHTML = `<div class="in">${h}</div>`;
  const f = focus && panel.querySelector(focus);
  if (f) {
    f.setAttribute("tabindex", "-1");
    f.focus({ preventScroll: true });
    if (innerWidth < 901) $("#stage").scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// headings use curly apostrophes (see TYPOGRAPHY.md)
const curly = (s) => s.replace(/(\w)'(\w)/g, "$1\u2019$2");

// the opening screen. The same markup is in the page HTML, so it shows before this runs.
export const homeHtml = () =>
  `<p class="kick">Free AI skills test</p><h1 style="margin-top:18px">Can you reach the centre?</h1><p class="lead">Answer 40 questions and find out if you're a beginner, AI literate, AI fluent or AI native. The maze has four rings, and each one is harder than the last.</p><div class="row"><button class="btn" id="start">Start the test <span aria-hidden="true">→</span></button><span class="count">Free. No email.</span></div><ol class="rings">${ROUNDS.map((r, i) => `<li><b>${r[0]}</b><span>${RING_LINES[i]}</span></li>`).join("")}</ol>`;

function home() {
  $("#stage").classList.remove("play");
  $("#after").hidden = true;
  $("#about").hidden = false;
  light();
  go(-1);
  show(homeHtml());
  $("#start").onclick = () => {
    const seen = new Set(store("tg-test-seen") || []);
    S = newTest(BANK, seen);
    store("tg-test-seen", [...seen]);
    save();
    screen();
  };
}
function gate() {
  const r = S.i / 10, R0 = ROUNDS[r];
  go(S.i - 0.5);
  show(
    `<div class="gate"><p class="kick">Ring ${r + 1} of 4</p><h2 id="hd">${R0[0]}</h2><p>${R0[3]}</p><div class="row"><button class="btn" id="on">${r ? "Go through the gate" : "Enter the maze"} <span aria-hidden="true">→</span></button></div></div>`,
    "#hd"
  );
  $("#on").onclick = () => {
    S.gate = false;
    save();
    screen();
  };
}
function question() {
  const x = S.q[S.i], q = byId[x.id], v = S.a[S.i];
  go(S.i);
  show(
    `<div class="qtop"><p class="kick">Ring ${x.r + 1}: ${ROUNDS[x.r][0]}</p><span class="count">${S.i + 1} of 40</span></div><form><fieldset><legend id="hd">${curly(esc(q.q))}</legend><div class="opts">${x.ord
      .map(
        (o, n) =>
          `<label class="opt${o < 0 ? " un" : ""}"><input type="radio" name="o" value="${o}"${v === o ? " checked" : ""}><i aria-hidden="true">${o < 0 ? "?" : "ABCD"[n]}</i><span>${o < 0 ? "I'm not sure" : esc(q.o[o])}</span></label>`
      )
      .join("")}</div></fieldset><div class="row"><button class="btn" id="next"${v === null ? " disabled" : ""}>${S.i === 39 ? "See my level" : "Next"} <span aria-hidden="true">→</span></button>${S.i ? '<button type="button" class="link" id="back">Back</button>' : ""}</div></form>`,
    "#hd"
  );
  $("#live").textContent = `Question ${S.i + 1} of 40`;
  const form = panel.querySelector("form");
  form.onchange = (e) => {
    S.a[S.i] = +e.target.value;
    save();
    $("#next").disabled = false;
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (S.a[S.i] === null) return;
    S.i++;
    S.gate = S.i % 10 === 0 && S.i < 40;
    save();
    screen();
  };
  if ($("#back"))
    $("#back").onclick = () => {
      S.i--;
      S.gate = false;
      save();
      screen();
    };
}
function result() {
  const g = grade(S.q, S.a), L = LV[g.l];
  $("#stage").classList.remove("play");
  go(40);
  setTimeout(() => light(g.rs), still ? 0 : 900);
  const why =
    g.l < g.raw
      ? `You scored enough points for ${LV[g.raw][0]}, but ${g.raw === 3 && g.rs[0] >= 14 ? "you need at least six hard questions right" : "that level also needs stronger everyday habits"}. That's why your level is ${L[0]}.`
      : "";
  show(
    `<p class="kick">You reached the centre</p><h1 id="hd" style="margin:16px 0 20px">You’re ${g.l ? "" : "a "}${g.l ? L[0] : "beginner"}</h1><p class="score"><span id="n">${still ? g.total : 0}</span><small> out of 100</small></p><div class="trail"><div class="bar"><i style="left:${g.total}%"></i></div><div class="names" aria-hidden="true">${LV.map((x, i) => `<span class="${i === g.l ? "on" : ""}">${x[0]}</span>`).join("")}</div></div>${why ? `<p class="note">${why}</p>` : ""}<p class="lead">${L[1]}</p><div class="row"><a class="btn" href="${L[3]}">${L[2]} <span aria-hidden="true">→</span></a><button class="link" id="copy">Copy my result</button><button class="link" id="again">Try again</button></div>`,
    "#hd"
  );
  if (!still) {
    const t0 = performance.now();
    const c = (n) => {
      const p = Math.min(1, (n - t0) / 1400), e = $("#n");
      if (!e) return;
      e.textContent = Math.round(g.total * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(c);
    };
    requestAnimationFrame(c);
  }
  // how well each topic went, and what to read next
  const T = {};
  S.q.forEach((x, i) => {
    const q = byId[x.id], m = x.r ? ROUNDS[x.r][2] : 2;
    (T[q.t] ??= { g: 0, m: 0 });
    T[q.t].g += pts(x, S.a[i]);
    T[q.t].m += m;
  });
  const ts = Object.entries(T).map(([k, v]) => [k, v.g / v.m]).sort((a, b) => b[1] - a[1]);
  const miss = S.q.map((x, i) => [x, S.a[i]]).filter(([x, a]) => x.r && a !== 0);
  const links = [];
  for (const [k] of [...ts].reverse()) if (links.length < 3 && TOPICS[k][1] !== L[3]) links.push([k, TOPICS[k][1]]);
  $("#after").innerHTML = `<section class="sec"><h2>Where you’re strong, and what to learn next</h2><div class="cols"><div>${ts
    .map(([k, p]) => `<div class="top"><strong>${TOPICS[k][0]}</strong><span>${Math.round(p * 100)}%</span><div class="t"><i style="width:${p * 100}%"></i></div></div>`)
    .join("")}</div><div class="next">${links
    .map(([k, u]) => `<a href="${u}"><span>${TOPICS[k][0]}<small>${Math.round((T[k].g / T[k].m) * 100) >= 80 ? "Go even deeper" : "One of your weaker topics"}</small></span><span aria-hidden="true">→</span></a>`)
    .join("")}</div></div></section>
 <section class="sec"><h2>${miss.length ? `${miss.length} to look at again` : "You missed nothing"}</h2><div style="margin-top:26px">${miss
   .map(([x, a]) => {
     const q = byId[x.id];
     return `<details><summary>${esc(q.q)}</summary>${
       x.r === 3
         ? `<p>We keep the answers to the hard questions secret, so your next try is fair.</p>`
         : `<p>${a === null || a < 0 ? "You weren't sure." : `You said: ${esc(q.o[a])}.`}</p><p><b>Right answer:</b> ${esc(q.o[0])}</p><p>${esc(q.e)}</p>`
     }<p class="l"><a href="${q.u}">Read more about this</a></p></details>`;
   })
   .join("")}</div></section>`;
  $("#after").hidden = false;
  $("#again").onclick = () => {
    S = null;
    store("tg-test-now", null, sessionStorage);
    home();
    scrollTo({ top: 0 });
  };
  $("#copy").onclick = async (e) => {
    const t = `I scored ${g.total} out of 100 on the Thinking Gravity AI skills test. My level: ${L[0]}. https://thinkinggravity.com/ai-skills-test`;
    try {
      await navigator.clipboard.writeText(t);
      e.target.textContent = "Copied";
    } catch (_) {
      prompt("Copy your result:", t);
    }
  };
}
function screen() {
  $("#after").hidden = true;
  $("#about").hidden = S.i < 40;
  $("#stage").classList.add("play");
  light();
  S.i >= 40 ? result() : S.gate ? gate() : question();
}

paint(-1);
S && S.q && S.q.every((x) => byId[x.id]) ? screen() : home();

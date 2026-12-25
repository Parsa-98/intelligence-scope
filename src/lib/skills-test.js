// The AI Skills Test: rounds, levels, question picking and scoring.
//
// The questions live in src/data/skills-test-bank.json:
//   habits  10 questions, 3 options each, worth 0, 1 or 2 points (in that order)
//   basics  100 questions, 4 options, the first option is right, 2 points each
//   deeper  100 questions, 4 options, the first option is right, 3 points each
//   hard    10 questions, 4 options, the first option is right, 3 points each
// Each question has t (topic), q (question), o (options), u (a page to read)
// and, apart from habits, e (the explanation shown on the result page).
//
// A test is 40 questions: all 10 habits, 10 drawn from basics, 10 drawn from
// deeper and all 10 hard ones. Answers are shown in random order, and every
// question but the habits also offers "I'm not sure" (worth 0). 100 points in all.

export const ROUNDS = [
  ["Your habits", "habits", 2, "How do you use AI today? There are no wrong answers here, so be honest."],
  ["What you know", "basics", 2, "Ten questions about the basics."],
  ["Going deeper", "deeper", 3, "Ten questions about how AI systems really work."],
  ["The hard ones", "hard", 3, "Ten difficult questions about building with AI. Take your time."],
];

export const RING_LINES = [
  "10 questions about how you use AI",
  "10 questions about the basics",
  "10 questions about how it works",
  "10 difficult questions about building with AI",
];

export const TOPICS = {
  use: ["Using AI well", "/use-ai/work/"],
  check: ["Checking AI output", "/articles/how-to-check-ai-output/"],
  how: ["How AI works", "/articles/how-language-models-work/"],
  sys: ["AI systems and agents", "/articles/how-ai-agents-work/"],
  safe: ["Safety and privacy", "/news/prompt-injection-still-breaks-ai-agents/"],
};

// name, text, button label, button link
export const LV = [
  ["Beginner", "You're at the start, and that's a good place to be. You don't need technical knowledge. Learn the few basic ideas first, then try AI on one small task.", "Start with the basics", "/learn/"],
  ["AI literate", "You know the basics and can use AI for simple tasks. Your next step is trust: knowing which answers you can use and which you need to check.", "Learn to check AI output", "/articles/how-to-check-ai-output/"],
  ["AI fluent", "You understand AI and you know how to get good results. Now move from single prompts to work you can repeat in your own job.", "Choose the guide for your job", "/use-ai/#by-job"],
  ["AI native", "AI is part of how you work. You know how it works, you test it, and you know what to keep for yourself. Now improve one process, and help someone else learn.", "Improve your workflows", "/use-ai/operations/"],
];

export const shuffle = (a, rnd = Math.random) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// how many questions of each topic a test draws from basics and deeper
const QUOTA = {
  basics: { how: 3, use: 2, check: 2, safe: 1, sys: 1 },
  deeper: { how: 4, sys: 3, check: 2, safe: 1 },
};

/** Draw 10 questions from one level, avoiding ones already seen until the bank runs low. */
export function draw(bank, level, seen, rnd = Math.random) {
  let pool = shuffle(bank[level].filter((q) => !seen.has(q.id)), rnd);
  if (pool.length < 10) {
    bank[level].forEach((q) => seen.delete(q.id));
    pool = shuffle(bank[level], rnd);
  }
  const out = [];
  for (const [t, n] of Object.entries(QUOTA[level])) out.push(...pool.filter((q) => q.t === t).slice(0, n));
  for (const q of pool) if (out.length < 10 && !out.includes(q)) out.push(q);
  out.forEach((q) => seen.add(q.id));
  return shuffle(out, rnd);
}

/**
 * A fresh test. Each entry: question id, round, and the order its options are
 * shown in (-1 is "I'm not sure"). Habits keep their order: 0, 1, 2.
 */
export function newTest(bank, seen, rnd = Math.random) {
  const pick = [bank.habits, draw(bank, "basics", seen, rnd), draw(bank, "deeper", seen, rnd), bank.hard];
  return {
    i: 0,
    gate: true,
    a: Array(40).fill(null),
    q: pick.flatMap((l, r) => l.map((q) => ({ id: q.id, r, ord: r ? shuffle([0, 1, 2, 3], rnd).concat(-1) : [0, 1, 2] }))),
  };
}

/** Points for one answer: habits score their option's index; elsewhere option 0 is right. */
export const pts = (q, a) => (a === null || a < 0 ? 0 : q.r === 0 ? a : a === 0 ? ROUNDS[q.r][2] : 0);

/**
 * Score a finished test. rs: points per round; hard: hard questions right.
 * Bands: under 35 Beginner, under 60 AI literate, under 80 AI fluent, else AI native.
 * AI native also needs 14+ habit points and 6+ hard questions right;
 * AI fluent also needs 10+ habit points.
 */
export function grade(q, a) {
  const rs = [0, 0, 0, 0];
  q.forEach((x, i) => (rs[x.r] += pts(x, a[i])));
  const total = rs.reduce((s, x) => s + x);
  const hard = rs[3] / 3;
  let l = total < 35 ? 0 : total < 60 ? 1 : total < 80 ? 2 : 3;
  const raw = l;
  if (l === 3 && (rs[0] < 14 || hard < 6)) l = 2;
  if (l === 2 && rs[0] < 10) l = 1;
  return { rs, total, l, raw, hard };
}

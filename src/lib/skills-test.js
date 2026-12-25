// The AI Skills Test: questions, levels and scoring.
//
// Used by src/pages/ai-skills-test.astro, both to build the page and, in the
// browser, to score it. Nothing is stored or sent anywhere: the answers live in
// memory until the page is closed.
//
// Questions 1 to 7 are habits, scored 0 to 3. Questions 8 to 10 are small
// challenges: the right answer scores 3, the others 0. Points are never shown.

export const QUESTIONS = [
  {
    id: 1,
    kind: "habit",
    name: "Practice",
    text: "How often do you use AI for work or study?",
    shuffle: false, // answers to question 1 stay in the order shown
    options: [
      { text: "Never, or I've tried it once or twice", points: 0 },
      { text: "A few times a month", points: 1 },
      { text: "A few times a week", points: 2 },
      { text: "Most working days", points: 3 },
    ],
    strength: "You use AI regularly.",
    gap: "Use AI on one small task each week.",
    gapLink: "/use-ai/work",
  },
  {
    id: 2,
    kind: "habit",
    name: "Context",
    text: "What do you usually give AI when you ask for help?",
    options: [
      { text: "A short question, or I don't use AI yet", points: 0 },
      { text: "A question with some background", points: 1 },
      { text: "Background, my goal and the format I want", points: 2 },
      { text: "All of that, plus examples or the original files", points: 3 },
    ],
    strength: "You give AI what it needs.",
    gap: "Tell AI your goal, background and format.",
    gapLink: "/use-ai/work",
  },
  {
    id: 3,
    kind: "habit",
    name: "Improving answers",
    text: "The first answer isn't good. What do you usually do?",
    options: [
      { text: "Accept it or give up", points: 0 },
      { text: "Ask again in different words", points: 1 },
      { text: "Say what's wrong and add the missing details", points: 2 },
      { text: "Improve my instructions, so it also works next time", points: 3 },
    ],
    strength: "You know how to improve a weak answer.",
    gap: "Say what's wrong and add the missing details.",
    gapLink: "/use-ai/learn",
  },
  {
    id: 4,
    kind: "habit",
    name: "Checking",
    text: "You want to use an AI answer for something important. What do you do first?",
    options: [
      { text: "Use it as it is", points: 0 },
      { text: "Read it and look for anything strange", points: 1 },
      { text: "Check the numbers, names and sources", points: 2 },
      { text: "Decide how risky a mistake is, then compare the key claims with the original source", points: 3 },
    ],
    strength: "You check before you trust.",
    gap: "Check numbers, names and sources first.",
    gapLink: "/articles/how-to-check-ai-output",
  },
  {
    id: 5,
    kind: "habit",
    name: "Repeatable work",
    text: "Do you have an AI setup that you use again and again?",
    options: [
      { text: "No, I start from zero each time", points: 0 },
      { text: "I've saved a few prompts", points: 1 },
      { text: "I have saved instructions for at least one regular task", points: 2 },
      { text: "I have a repeatable workflow with instructions, examples and a check", points: 3 },
    ],
    strength: "You build setups you can use again.",
    gap: "Turn one weekly task into a saved setup.",
    gapLink: "/use-ai/operations",
  },
  {
    id: 6,
    kind: "habit",
    name: "Choosing tasks",
    text: "How do you decide which tasks to give AI?",
    options: [
      { text: "I haven't thought about it", points: 0 },
      { text: "I use it when it looks faster", points: 1 },
      { text: "I avoid it for some sensitive or important tasks", points: 2 },
      { text: "I split the task into steps, and decide which are for AI, which are for me and which need my approval", points: 3 },
    ],
    strength: "You know what to give AI.",
    gap: "Split a task into steps before you give it to AI.",
    gapLink: "/articles/how-ai-agents-work",
  },
  {
    id: 7,
    kind: "habit",
    name: "Privacy",
    text: "What do you do before you put private or work information into AI?",
    options: [
      { text: "I haven't thought about it", points: 0 },
      { text: "I try not to share too much", points: 1 },
      { text: "I remove names and private details", points: 2 },
      { text: "I know which information and tools are allowed, and I follow that every time", points: 3 },
    ],
    strength: "You protect private information.",
    gap: "Find out what you're allowed to share with AI.",
    gapLink: "/articles/how-to-check-ai-output",
  },
  {
    id: 8,
    kind: "challenge",
    text: 'A company had 200 customers last year and has 300 now. AI writes: "Customers grew by 33%." What is true?',
    options: [
      { text: "The answer is right" },
      { text: "It should be 50%", correct: true },
      { text: "It should be 100%" },
      { text: "There isn't enough information" },
    ],
    explanation: "The company added 100 customers to the original 200. That's 50%.",
  },
  {
    id: 9,
    kind: "challenge",
    text: "AI gives you a statistic with a link. The link opens, and the page is about the right topic. What do you know now?",
    options: [
      { text: "The statistic is correct" },
      { text: "The page exists, but I still need to find the number in it", correct: true },
      { text: "The AI has checked the source" },
      { text: "The statistic is correct if another AI tool agrees" },
    ],
    explanation: "A working link only proves that the page exists. Open it and look for the exact claim.",
  },
  {
    id: 10,
    kind: "challenge",
    text: "You built an AI workflow and tested it on five easy examples. All five were right. What should you do next?",
    options: [
      { text: "Use it for everything" },
      { text: "Test it on messy examples and compare the results with your own work", correct: true },
      { text: "Ask the AI if the workflow is reliable" },
      { text: "Change to a newer AI model" },
    ],
    explanation: "Easy examples hide problems. Messy ones show you where the workflow breaks.",
  },
];

export const LEVELS = {
  beginner: {
    name: "Beginner",
    text: "You're at the start, and that's a good place to be. You don't need technical knowledge. Learn the few basic ideas first, then try AI on one small task.",
    button: { label: "Start with step 1", href: "/start" },
  },
  literate: {
    name: "AI literate",
    text: "You understand the basics and you can use AI for simple tasks. Your next step is trust: knowing which answers you can use and which you need to check.",
    button: { label: "Learn to check AI output", href: "/articles/how-to-check-ai-output" },
  },
  fluent: {
    name: "AI fluent",
    text: "You use AI often and you know how to get good results. Now move from single prompts to tasks you can repeat in your own job.",
    button: { label: "Choose the guide for your job", href: "/use-ai#by-job" },
  },
  native: {
    name: "AI native",
    text: "AI is part of how you work. You build workflows, test them and know what to keep for yourself. Now improve one process, and help someone else learn.",
    button: { label: "Improve your workflows", href: "/use-ai/operations" },
  },
};

// Tie-breaks among questions 1 to 7: the gap goes to the first of these with the
// lowest score; the strength to the first of the reverse order with the highest.
const GAP_ORDER = [4, 7, 5, 6, 2, 3, 1];
const STRENGTH_ORDER = [...GAP_ORDER].reverse();

/** Points a chosen option is worth. `choice` is the option's index in QUESTIONS. */
export function pointsFor(question, choice) {
  const o = question.options[choice];
  if (!o) return 0;
  return question.kind === "challenge" ? (o.correct ? 3 : 0) : o.points;
}

/**
 * Score a finished test.
 * @param {number[]} answers  for each question in order, the index of the chosen option
 */
export function score(answers) {
  const pts = QUESTIONS.map((q, i) => pointsFor(q, answers[i]));
  const total = pts.reduce((a, b) => a + b, 0);
  const habit = (id) => pts[id - 1];
  const challengesRight = QUESTIONS.filter((q, i) => q.kind === "challenge" && pts[i] === 3).length;

  let level = total <= 7 ? "beginner" : total <= 16 ? "literate" : total <= 24 ? "fluent" : "native";
  const byPoints = level;
  // AI native also needs 2+ points on question 4 and 2+ challenges right
  if (level === "native" && !(habit(4) >= 2 && challengesRight >= 2)) level = "fluent";
  // AI fluent also needs at least 1 challenge right
  if (level === "fluent" && challengesRight < 1) level = "literate";
  const lowered = level !== byPoints;

  const habits = QUESTIONS.filter((q) => q.kind === "habit");
  const scores = habits.map((q) => habit(q.id));
  const low = Math.min(...scores);
  const high = Math.max(...scores);
  const byId = (id) => habits.find((q) => q.id === id);
  // no strength when every habit scored 0; no gap when every habit scored 3
  const strength = high === 0 ? null : byId(STRENGTH_ORDER.find((id) => habit(id) === high));
  const gap = low === 3 ? null : byId(GAP_ORDER.find((id) => habit(id) === low));

  const challenges = QUESTIONS.filter((q) => q.kind === "challenge").map((q) => {
    const i = QUESTIONS.indexOf(q);
    return {
      question: q.text,
      chosen: q.options[answers[i]]?.text ?? "",
      answer: q.options.find((o) => o.correct).text,
      right: pts[i] === 3,
      explanation: q.explanation,
    };
  });

  return { total, level, lowered, challengesRight, strength, gap, challenges };
}

/** The sentence shown when a rule lowered the level. */
export const loweredText = (levelName) =>
  `Your habits are strong, but the challenges showed a gap in checking. That's why your level is ${levelName}.`;

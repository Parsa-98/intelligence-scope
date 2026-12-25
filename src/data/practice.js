// "Put it into practice": the one page each Learn article sends the reader to
// next, in another section. Keyed by the article's slug. To give a new article
// its link, add one line here. See CONTENT-GUIDE.md.
export const practice = {
  "what-is-artificial-intelligence": "/use-ai/work/",
  "what-is-machine-learning": "/use-ai/learn/",
  "what-are-neural-networks": "/use-ai/learn/",
  "what-is-generative-ai": "/use-ai/create/",
  "what-is-agi": "/articles/how-to-check-ai-output/",
  "what-is-a-large-language-model": "/articles/how-to-check-ai-output/",
  "how-language-models-work": "/articles/how-to-check-ai-output/",
  "how-reasoning-models-work": "/use-ai/operations/",
  "how-multimodal-ai-works": "/use-ai/work/",
  "retrieval-augmented-generation": "/use-ai/support/",
  "ai-search-engines-explained": "/use-ai/marketing/",
  "how-ai-agents-work": "/use-ai/operations/",
  "how-fine-tuning-works": "/use-ai/operations/",
  "what-open-source-ai-means": "/best/best-large-language-models/",
  "how-ai-models-are-evaluated": "/best/best-large-language-models/",
};

// Read next on an article, when it should not be the usual three related
// articles. Keyed by slug; each entry is a list of page addresses.
export const readNextOverride = {
  "how-to-check-ai-output": ["/use-ai/work/", "/use-ai/marketing/", "/use-ai/operations/"],
};

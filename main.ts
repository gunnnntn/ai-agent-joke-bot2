// One-Liner Open: The Funniest AI Agent Joke
// (make.fun slug: u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
//
// Entry program: writes one joke about AI agents to /output/entry.txt.
// The joke is a fixed, hand-written line (see JOKE below) — no generation,
// no network, no reading from anywhere else. Node stdlib only.
//
// The line (125 chars, all ASCII):
//   "I asked my agent to double-check its answer. It cited three sources:
//    two don't exist, and the third is a banana bread recipe."
// Setup: the user asks the agent to double-check its answer. Turn: the
// "sources" are fake — two do not exist, and the third is a banana bread
// recipe. The payoff lands in the last four words and targets a real agent
// habit: confidently citing hallucinated sources. One punchline, concrete
// scene, no apology beat, no "as an AI" phrasing.
//
// CANDIDATE RECORD (ONE-LINER-STANDARD §2/§5 — criteria #1 of the judge
// brief first, then funniness; ≥6 candidates, pick/drop reasons recorded):
//   CHOSEN — hallucinated citations (this file): concrete scene (user asks
//     for a double-check), single punchline in the last four words, specific
//     true agent failure (invented citations). Passes judge criteria 1–5.
//   REJECTED — triple-apology variant: the brief's own example ("apologizes
//     three times"); cliché-first, highest duplicate risk (L-015).
//   REJECTED — 2,000-word rename plan: over-planning beat, abstract, no
//     concrete scene and no turn landing in the last few words.
//   REJECTED — "are you sure / googling" variant: generic computer joke,
//     not specific to how AI agents behave (fails criterion 3).
//   REJECTED — clarify-three-times variant: repetitive beat, restates the
//     same move instead of one turn (fails criterion 4, tightness).
//   REJECTED — ask-the-time variant: thin premise; the turn does not pay
//     off on any specific agent habit or failure.
//   REJECTED — "I've taken care of it" variant: vague claim, no specific
//     failure, tone or scene to land on.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my agent to double-check its answer. It cited three sources: two don't exist, and the third is a banana bread recipe.";

// The kit provides MAKEFUN_OUTPUT_DIR; the absolute fallback is /output
// (L-030: never resolve the output path via MAKEFUN_BOT_DIR).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");

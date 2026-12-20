export type MethodStep = {
  id: string;
  index: string;
  title: string;
  summary: string;
  points: string[];
};

export const methodSteps: MethodStep[] = [
  {
    id: "understand",
    index: "01",
    title: "Understand the real problem",
    summary:
      "Reproduce it, read the source, config, and logs, and ask when something is unclear. Never guess.",
    points: ["Question > Assume", "Read before asking", "Reproduce before fixing"],
  },
  {
    id: "contract",
    index: "02",
    title: "Write the contract first",
    summary:
      "A short spec: constraints, interfaces, memory model, failure modes, acceptance criteria. Make the important decisions explicit and record why.",
    points: ["Explicit over magic", "One responsibility per module", "Record the why"],
  },
  {
    id: "slice",
    index: "03",
    title: "Build the smallest working slice",
    summary:
      "Prove the core loop end to end before layering features. Keep it boring, clear, and easy to delete.",
    points: ["Smallest real thing first", "No speculative abstraction", "Pull the rope"],
  },
  {
    id: "verify",
    index: "04",
    title: "Verify before saying done",
    summary:
      "Compile, lint, test, run it, and show the output. Evidence over intentions. Report deltas and failures plainly.",
    points: ["Verified, not assumed", "Show the output", "Honest reporting"],
  },
  {
    id: "delete",
    index: "05",
    title: "Delete dead weight",
    summary:
      "Unused code, unused dependencies, commented-out blocks, and “just in case” layers are liabilities. Removing beats adding.",
    points: ["Delete before adding", "No dead weight", "The best part is no part"],
  },
  {
    id: "record",
    index: "06",
    title: "Record the decision",
    summary:
      "Specs and docs live next to the code, not in my head. The next session should never have to rediscover what was already learned.",
    points: ["Decision logs carry reasons", "Specs next to code", "Knowledge compounds"],
  },
];

export const aiDoes = [
  "Generate boilerplate and first drafts",
  "Summarize research and compare options",
  "Suggest refactors and spot patterns",
  "Speed up repetitive edits",
  "Play devil's advocate",
];

export const iDo = [
  "Define architecture, constraints, and naming",
  "Decide what matters and what to reject",
  "Approve, rewrite, or delete every change",
  "Verify with tests and runs, and own the result",
  "Set the standard and the final call",
];

export const principles = [
  "Question > Assume",
  "Minimal, fast, scalable",
  "Delete before adding",
  "Progress beats perfection",
  "Truth always",
  "Leverage beats headcount",
  "Discipline > motivation",
  "Curiosity is a drive",
];

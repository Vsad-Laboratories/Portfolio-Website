export type MethodStep = {
  id: string;
  index: string;
  title: string;
  summary: string;
};

export const methodSteps: MethodStep[] = [
  {
    id: "understand",
    index: "01",
    title: "Understand the real problem",
    summary:
      "Reproduce it, read the source, config, and logs. Ask when something is unclear; never guess.",
  },
  {
    id: "contract",
    index: "02",
    title: "Write the contract first",
    summary:
      "Constraints, interfaces, failure modes, and acceptance criteria. Make the important decisions explicit and record why.",
  },
  {
    id: "slice",
    index: "03",
    title: "Build the smallest real slice",
    summary:
      "Prove the core loop end to end before layering features. Keep it boring, clear, and easy to delete.",
  },
  {
    id: "verify",
    index: "04",
    title: "Verify before it ships",
    summary:
      "Compile, test, run it, and show the output. Evidence over intentions; report failures plainly.",
  },
];

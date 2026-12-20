export const letter = {
  title: "The Ask — A Letter to Elon",
  note: "Written as a letter to Elon. It applies to anyone with a hard enough problem.",
  paragraphs: [
    "Elon,",
    "I'm VsadLabs — the builder and Owner of VSAD (Vortex Systems and Defenses), a one-person R&D lab that operates like a full engineering org.",
    "I'm not writing to ask for a job title or a comfortable seat. I'm asking for the hardest, least-specified problem on your desk — the one nobody has a ticket for yet — and a chance to be your personal developer: the person who turns your roughest idea into a spec, a prototype, a working system, and a list of what broke.",
    "I think in first principles, I'd rather delete code than add it, and I don't believe in waiting for permission or credentials to build something. I've designed a programming language and its compiler, shipped a native Rust utility platform for Arch Linux, built an aerospace math framework with formal proofs and validation gates, written embedded flight-controller code, built terminal-native developer tools and a spiking neural network from scratch, and run a 15-division knowledge system that keeps my projects, research, and decisions in one head.",
    "I use AI heavily — as fast iterators, researchers, and reviewers. Not as my author. I own the architecture, the constraints, the decisions, and the final line of code. If every AI tool vanished tomorrow, I would still ship. The tools make me faster; they do not make me.",
    "I know how a one-person lab reads to a company your size. But ownership is the only thing that scales from zero, and I've spent my time building. Give me a trial problem — something real, not a toy — and judge me by the output, not by my résumé.",
    "I want to work where the physics is hard and the standards are insane. That's why I'm writing to you.",
    "— VsadLabs\nOwner, VSAD — Vortex Systems and Defenses",
  ],
  deliverables: [
    {
      index: "01",
      title: "A crisp technical spec and risk list",
      detail: "Constraints, interfaces, failure modes, and what could go wrong before code is written.",
    },
    {
      index: "02",
      title: "A working prototype or patch",
      detail: "The smallest real slice that proves the core loop end to end.",
    },
    {
      index: "03",
      title: "Tests and verification evidence",
      detail: "Compiled, linted, tested, run. Output shown, not implied.",
    },
    {
      index: "04",
      title: "Honest documentation",
      detail: "What works, what doesn't, and exactly what I would do next.",
    },
  ],
} as const;

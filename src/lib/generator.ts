import {
  HackathonInput,
  HackathonPlan,
  Team,
  TeamMember,
  Track,
  TimelineItem,
  JudgingCriterion,
  Capability,
  SprintModel,
  Award,
  TechPrinciple,
} from "./types";

// ──────────────────────────────────────────────
//  Deterministic seeded random helper
// ──────────────────────────────────────────────
function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return ((s >>> 0) / 0xffffffff);
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ──────────────────────────────────────────────
//  Hackathon Plan Generator
// ──────────────────────────────────────────────
const ADJECTIVES = [
  "Quantum", "Nebula", "Apex", "Fusion", "Nova", "Pixel",
  "Forge", "Nexus", "Hyper", "Volt", "Cyber", "Horizon",
];
const NOUNS = [
  "Sprint", "Surge", "Wave", "Hack", "Quest", "Spark",
  "Build", "Launch", "Shift", "Edge", "Blitz", "Storm",
];

const DOMAIN_TRACKS: Record<string, Track[]> = {
  default: [
    {
      name: "Open Innovation",
      description: "Build anything that solves a real problem.",
      exampleIdeas: ["Community app", "Productivity tool", "Data dashboard"],
    },
    {
      name: "Social Impact",
      description: "Use technology to drive positive change.",
      exampleIdeas: ["Accessibility tool", "Mental health app", "Education platform"],
    },
    {
      name: "Developer Tooling",
      description: "Build tools for developers.",
      exampleIdeas: ["CLI utility", "Code review bot", "API testing tool"],
    },
  ],
  AI: [
    {
      name: "Generative AI",
      description: "Leverage large language models and generative models.",
      exampleIdeas: ["AI writing assistant", "Image generation pipeline", "Prompt library"],
    },
    {
      name: "AI for Good",
      description: "Apply AI to societal challenges.",
      exampleIdeas: ["Medical diagnosis helper", "Climate forecasting", "Disaster response bot"],
    },
    {
      name: "Edge AI",
      description: "Run ML models on devices with limited resources.",
      exampleIdeas: ["On-device OCR", "Real-time object detection", "Offline voice assistant"],
    },
  ],
  Web: [
    {
      name: "Web Experiences",
      description: "Push the boundaries of browser technology.",
      exampleIdeas: ["Progressive Web App", "Real-time collaboration tool", "Browser extension"],
    },
    {
      name: "E-Commerce & Payments",
      description: "Reimagine commerce on the web.",
      exampleIdeas: ["One-click checkout", "Subscription manager", "Crypto payment gateway"],
    },
    {
      name: "Developer Productivity",
      description: "Tools that make web development faster.",
      exampleIdeas: ["Component library generator", "SEO analyzer", "Performance monitor"],
    },
  ],
  Sustainability: [
    {
      name: "Green Tech",
      description: "Technology to reduce environmental impact.",
      exampleIdeas: ["Carbon footprint tracker", "Smart energy monitor", "EV charging finder"],
    },
    {
      name: "Circular Economy",
      description: "Solutions that extend product lifecycles.",
      exampleIdeas: ["Repair marketplace", "Item sharing app", "Waste classification AI"],
    },
    {
      name: "Climate Data",
      description: "Visualise and act on climate information.",
      exampleIdeas: ["Air quality map", "Weather anomaly detector", "Flood prediction tool"],
    },
  ],
  Healthcare: [
    {
      name: "Patient Experience",
      description: "Improve how patients interact with the health system.",
      exampleIdeas: ["Appointment scheduler", "Symptom checker", "Medication reminder"],
    },
    {
      name: "Clinical Decision Support",
      description: "Help clinicians make better decisions faster.",
      exampleIdeas: ["Drug interaction checker", "Diagnostic aide", "Treatment plan generator"],
    },
    {
      name: "Mental Wellness",
      description: "Apps and services for mental health.",
      exampleIdeas: ["Mood tracker", "Guided meditation app", "Peer support platform"],
    },
  ],
};

const SURPRISE_CONSTRAINTS = [
  "🎲 All UI must be built with only CSS Grid — no Flexbox!",
  "⏱️ You have 30 minutes less than planned. Prioritise ruthlessly.",
  "🌐 Your solution must work fully offline.",
  "🎨 Your entire colour palette is limited to 3 colours.",
  "🔇 No audio or video — text and images only.",
  "🤝 Every team must integrate an API from another team's project.",
  "♿ Accessibility first — your app must score 100 on Lighthouse a11y.",
  "📱 Mobile-only — desktop layout is forbidden.",
  "⚡ Under 50 KB of JavaScript on the critical path.",
  "🗣️ Your pitch must be delivered entirely as a live demo with no slides.",
];

export function generateHackathonPlan(input: HackathonInput): HackathonPlan {
  const seed = input.participants * 31 + input.teamSize * 17 + input.duration.length * 7;
  const rng = seededRng(seed);

  const name = `${pick(ADJECTIVES, rng)} ${pick(NOUNS, rng)} ${new Date().getFullYear()}`;
  const theme = `${input.domain || "Innovation"} × ${pick(["Future", "Impact", "Scale", "Speed", "People"], rng)}`;

  // Tracks
  const domainKey = Object.keys(DOMAIN_TRACKS).find(
    (k) => input.domain?.toLowerCase().includes(k.toLowerCase())
  ) ?? "default";
  const tracks = (DOMAIN_TRACKS[domainKey] ?? DOMAIN_TRACKS.default).slice(0, 3);

  // Rules
  const rules = [
    `Teams must have between 1 and ${input.teamSize} members.`,
    "All code must be written during the hackathon.",
    "Open-source libraries and APIs are allowed.",
    "Each team must submit a working prototype + short demo video.",
    `Projects must relate to the theme: ${theme}.`,
    "Participants must respect the Code of Conduct at all times.",
    "Judges' decisions are final.",
  ];

  // Timeline
  const timeline = buildTimeline(input.duration);

  // Judging
  const judgingCriteria: JudgingCriterion[] = [
    { name: "Innovation", weight: 25, description: "How novel and creative is the idea?" },
    { name: "Impact", weight: 25, description: "Does it solve a real problem meaningfully?" },
    { name: "Technical Execution", weight: 20, description: "Quality, completeness, and robustness of the build." },
    { name: "User Experience", weight: 15, description: "Ease of use and design quality." },
    { name: "Presentation", weight: 15, description: "Clarity of the pitch and demo." },
  ];

  const surpriseConstraint = pick(SURPRISE_CONSTRAINTS, rng);

  const sprintModel: SprintModel = {
    totalDuration: input.duration,
    numberOfSprints: 4,
    hoursPerSprint: 6,
    totalHours: 24,
    sprintPhases: ["Discover", "Decide", "Build", "Test", "Learn", "Improve"],
    checkpointItems: [
      "Capability chosen this sprint and why",
      "Decision logic behind sequencing",
      "What was built or prototyped",
      "What improved from last sprint",
      "Challenges faced",
      "Team dynamics and collaboration quality",
      "Shipping status",
      "What comes next and why",
    ],
  };

  const capabilities: Capability[] = tracks.map((t, i) => ({
    number: i + 1,
    name: t.name,
    what: t.description,
    why: `This capability is essential to the ${theme} theme and addresses a core challenge in ${input.domain}.`,
    helps: t.exampleIdeas.map((idea) => `Build: ${idea}`),
    examples: t.exampleIdeas,
    outputs: [`A ${t.name} report`, `A ${t.name} dashboard`, `A ${t.name} action plan`],
  }));

  const techPrinciples: TechPrinciple[] = [
    { name: "Agentic Architecture", description: "Build modular agents that can work independently and together." },
    { name: "Pipeline Workflows", description: "Design clear input-output pipelines for every capability." },
    { name: "Guardrails First", description: "Every agent must have explicit boundaries and fallback logic." },
    { name: "Scalable Microservices", description: "Each component should be independently deployable and replaceable." },
  ];

  const awards: Award[] = [
    { title: "Best Overall", description: "Strongest end-to-end solution" },
    { title: "Best Innovation", description: "Most creative and novel approach" },
    { title: "Best Execution", description: "Highest quality build and delivery" },
    { title: "Best Design", description: "Outstanding user experience and interface" },
    { title: "Best Collaboration", description: "Exemplary teamwork and shared ownership" },
  ];

  const description = buildDescription(input, theme);

  return {
    name,
    theme,
    tagline: `Building intelligent systems that think, adapt, and scale in ${input.domain}.`,
    visionStatement: input.learningGoals
      ? `This hackathon is not about building apps — it is about solving a real problem: ${input.learningGoals}.`
      : `This hackathon is not about building apps — it is about building systems that understand context, make decisions, and drive real change in ${input.domain}.`,
    purpose: `This hackathon challenges participants to move beyond basic software and build intelligent, scalable solutions in ${input.domain}. It is designed to accelerate learning through execution, pressure, and collaboration.`,
    missionStatement: `Design, build, and ship an intelligent ${input.domain} system that creates measurable, real-world impact.`,
    description,
    problemStatement: {
      headline: input.learningGoals
        ? `${input.learningGoals} — this is the core problem this hackathon is designed to solve.`
        : `The ${input.domain} sector lacks intelligent, integrated tools that help practitioners act on data in real time.`,
      context: input.learningGoals
        ? `Despite rapid advances in ${input.domain}, most practitioners still cannot achieve: "${input.learningGoals}". The tools, environments, and structured pathways to get there simply do not exist at scale.`
        : `Practitioners in ${input.domain} continue to rely on fragmented workflows, manual processes, and siloed systems.`,
      impact: `People working in ${input.domain} are held back from real progress because this problem goes unsolved. Time is wasted, quality suffers, and high-potential practitioners plateau without the right challenges or systems.`,
      currentGap: `Existing solutions in ${input.domain} do not address "${input.learningGoals || 'this need'}" in a hands-on, realistic, high-pressure way. Learning resources are passive, isolated, and disconnected from real-world constraints.`,
      hackathonAnswer: `This hackathon gives participants ${input.duration} to build real systems that directly solve this problem — under realistic conditions, with their peers, shipping something that works before they leave the room.`,
    },
    winningProjectCriteria: [
      "Includes at least one AI-powered or autonomous component that makes decisions without manual input",
      "Uses real or realistic data — not mock data",
      "Demonstrates measurable impact: time saved, cost reduced, errors prevented, or accessibility improved",
      "Built on a scalable, modular architecture that could realistically grow beyond the hackathon",
      "Works end-to-end in a live demo with no hand-waving",
    ],
    uniqueTwist: `Every solution must include at least one autonomous component — an agent, a real-time pipeline, or an intelligent decision engine — that acts without human intervention.`,
    tracks,
    capabilities,
    rules,
    timeline,
    judgingCriteria,
    sprintModel,
    techPrinciples,
    teamFormat: [
      `Teams of up to ${input.teamSize} members.`,
      "All members contribute across discovery, design, building, testing, and presentation — no passenger roles.",
      "Every team must include at least one AI-powered or data-driven component in their solution.",
    ],
    awards,
    finalStandard: `Do not build an app. Build a system that thinks. Show that you can identify the sharpest version of the problem, design an intelligent solution, ship it under pressure, and demonstrate real impact.`,
    surpriseConstraint,
  };
}

function buildDescription(input: HackathonInput, theme: string): string {
  return `A ${input.duration} hackathon for ${input.participants} participants focused on ${theme}. ` +
    `Teams of up to ${input.teamSize} will collaborate to build real solutions that demonstrate ${input.learningGoals || "creativity and technical skill"}.`;
}

function buildTimeline(duration: string): TimelineItem[] {
  const hours = parseDurationHours(duration);
  const half = Math.floor(hours / 2);
  const threeQ = Math.floor(hours * 0.75);
  return [
    { time: "Hour 0", activity: "🚀 Kickoff", description: "Opening ceremony, theme reveal, team formation & networking." },
    { time: "Hour 1", activity: "🧠 Ideation", description: "Teams brainstorm solutions and pick a direction." },
    { time: "Hour 2", activity: "🏗️ Build Phase 1", description: "Core feature development and proof-of-concept." },
    { time: `Hour ${half}`, activity: "📣 Mid-point Check-in", description: "Optional mentor office hours and progress sync." },
    { time: `Hour ${threeQ}`, activity: "🔧 Polish & Prep", description: "Bug fixes, UI polish, and preparing the demo." },
    { time: `Hour ${hours - 1}`, activity: "🛑 Submissions Close", description: "All projects must be submitted by this time." },
    { time: `Hour ${hours}`, activity: "🏆 Judging & Awards", description: "Live demos, judging, and prize ceremony." },
  ];
}

function parseDurationHours(duration: string): number {
  const match = duration.match(/(\d+)/);
  const n = match ? parseInt(match[1]) : 24;
  if (duration.toLowerCase().includes("week")) return n * 24 * 7;
  if (duration.toLowerCase().includes("day")) return n * 24;
  return n; // assume hours
}

// ──────────────────────────────────────────────
//  Team Generator
// ──────────────────────────────────────────────
const TEAM_NAMES = [
  "Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta",
  "Theta", "Lambda", "Sigma", "Omega", "Phoenix", "Titan",
  "Vortex", "Nebula", "Axiom", "Cipher", "Prism", "Relay",
];

const GENERIC_NAMES = [
  "Alex", "Jordan", "Morgan", "Taylor", "Casey", "Riley",
  "Jamie", "Drew", "Sage", "Quinn", "Parker", "Avery",
  "Skyler", "Rowan", "Blake", "Cameron", "Hayden", "Finley",
  "Logan", "Reese", "Emerson", "Kennedy", "Sydney", "Peyton",
  "Charlie", "Spencer", "Dakota", "Harley", "Kai", "River",
];

export function generateTeams(
  participants: number,
  teamSize: number,
  skillLevels: string[],
  plan: HackathonPlan
): Team[] {
  const rng = seededRng(participants * 13 + teamSize * 7);
  const numTeams = Math.ceil(participants / teamSize);
  const teamNamesShuffled = shuffle(TEAM_NAMES, rng).slice(0, numTeams);
  const namePool = shuffle([...GENERIC_NAMES], rng);
  const skillPool = skillLevels.length
    ? skillLevels
    : ["Beginner", "Intermediate", "Advanced"];

  const teams: Team[] = [];
  let nameIdx = 0;

  for (let i = 0; i < numTeams; i++) {
    const actualSize = i < numTeams - 1 ? teamSize : participants - teamSize * (numTeams - 1);
    const members: TeamMember[] = [];
    const skillsShuffled = shuffle(skillPool, rng);

    for (let j = 0; j < actualSize; j++) {
      members.push({
        name: namePool[nameIdx % namePool.length],
        skill: skillsShuffled[j % skillsShuffled.length],
      });
      nameIdx++;
    }

    const track = plan.tracks[i % plan.tracks.length];
    const ideaPrompt = generateIdeaPrompt(track, plan.theme, rng);

    teams.push({ id: i + 1, name: teamNamesShuffled[i], members, ideaPrompt });
  }

  return teams;
}

// ──────────────────────────────────────────────
//  Idea Prompt Generator
// ──────────────────────────────────────────────
const VERBS = ["Build", "Design", "Create", "Develop", "Prototype", "Launch"];
const FORMATS = [
  "a mobile app",
  "a web platform",
  "a CLI tool",
  "an API service",
  "a browser extension",
  "a dashboard",
  "a chatbot",
  "a browser game",
];
const AUDIENCES = [
  "students",
  "small businesses",
  "healthcare workers",
  "remote teams",
  "developers",
  "non-profits",
  "elderly users",
  "urban commuters",
];
const GOALS = [
  "that reduces friction in daily workflows",
  "that connects people with shared goals",
  "that makes complex data understandable",
  "that automates repetitive tasks",
  "that improves accessibility",
  "that encourages sustainable habits",
  "that surfaces hidden insights",
  "that simplifies decision-making",
];

export function generateIdeaPrompt(
  track: Track,
  theme: string,
  rng?: () => number
): string {
  const r = rng ?? (() => Math.random());
  return (
    `${pick(VERBS, r)} ${pick(FORMATS, r)} for ${pick(AUDIENCES, r)} ${pick(GOALS, r)}, ` +
    `inspired by the "${track.name}" track and the theme "${theme}".`
  );
}

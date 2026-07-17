export interface Project {
  id: string;
  index: string;
  name: string;
  cart: string; // cartridge label
  description: string;
  language: string;
  langColor: string;
  year: string;
  url: string;
  featured?: boolean;
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "findex",
    index: "001",
    name: "findex",
    cart: "SYS.TOOL",
    description:
      "Local code-intelligence graph written in Rust — maps an entire codebase for humans and AI agents alike. Tauri shell, ratatui terminal UI, MCP server built in.",
    language: "Rust",
    langColor: "#ffb000",
    year: "2026",
    url: "https://github.com/siddarthan007/findex",
    featured: true,
    tags: ["rust", "ai-agents", "mcp", "tauri", "ratatui"],
  },
  {
    id: "diffugpt-nepal",
    index: "002",
    name: "diffugpt-nepal",
    cart: "AI.CORE",
    description:
      "Diffusion-meets-GPT language model experiments — training generative text architectures from scratch in Python.",
    language: "Python",
    langColor: "#4d8fff",
    year: "2026",
    url: "https://github.com/siddarthan007/diffugpt-nepal",
    featured: true,
    tags: ["ai/ml", "llm", "diffusion"],
  },
  {
    id: "chromaguesser",
    index: "003",
    name: "chromaguesser",
    cart: "GAME.CART",
    description:
      "A chromatic reflex game — guess the colour before the timer drains. TypeScript front-end, deceptively simple, dangerously addictive.",
    language: "TypeScript",
    langColor: "#4dff5e",
    year: "2026",
    url: "https://github.com/siddarthan007/chromaguesser",
    tags: ["game", "web"],
  },
  {
    id: "convo-proj",
    index: "004",
    name: "convo-proj",
    cart: "AI.CORE",
    description:
      "Conversational interface project — natural-language pipelines and chat UX experiments.",
    language: "Python",
    langColor: "#4d8fff",
    year: "2026",
    url: "https://github.com/siddarthan007/convo-proj",
    tags: ["nlp", "chat"],
  },
  {
    id: "urbansoundcnn",
    index: "005",
    name: "urbansoundcnn",
    cart: "AI.CORE",
    description:
      "Convolutional network trained on the UrbanSound dataset — classifying the soundscape of a city, one spectrogram at a time.",
    language: "Python",
    langColor: "#4d8fff",
    year: "2026",
    url: "https://github.com/siddarthan007/urbansoundcnn",
    tags: ["cnn", "audio", "deep-learning"],
  },
  {
    id: "dart_innertube",
    index: "006",
    name: "dart_innertube",
    cart: "MOBILE.LIB",
    description:
      "Dart client for the InnerTube API — the engine room of YouTube, reverse-engineered into a clean Flutter-ready package.",
    language: "Dart",
    langColor: "#54d7ff",
    year: "2026",
    url: "https://github.com/siddarthan007/dart_innertube",
    tags: ["flutter", "api"],
  },
  {
    id: "dart_lyricals",
    index: "007",
    name: "dart_lyricals",
    cart: "MOBILE.LIB",
    description:
      "Synced-lyrics fetching library in Dart — because every music app deserves words on time.",
    language: "Dart",
    langColor: "#54d7ff",
    year: "2026",
    url: "https://github.com/siddarthan007/dart_lyricals",
    tags: ["flutter", "music"],
  },
  {
    id: "sse",
    index: "008",
    name: "sse",
    cart: "MOBILE.APP",
    description:
      "Server-sent events explored natively — Kotlin Android implementation of real-time streaming.",
    language: "Kotlin",
    langColor: "#c57bff",
    year: "2026",
    url: "https://github.com/siddarthan007/sse",
    tags: ["android", "realtime"],
  },
  {
    id: "laf",
    index: "009",
    name: "laf",
    cart: "WEB.APP",
    description:
      "A Svelte experiment — lightweight, reactive, and unreasonably fast. Web done the minimal way.",
    language: "Svelte",
    langColor: "#ff6b4d",
    year: "2025",
    url: "https://github.com/siddarthan007/laf",
    tags: ["svelte", "web"],
  },
  {
    id: "gym",
    index: "010",
    name: "GYM-",
    cart: "WEB.APP",
    description:
      "Workout tracker — log lifts, chart progress, stay consistent. TypeScript, MIT licensed.",
    language: "TypeScript",
    langColor: "#4dff5e",
    year: "2026",
    url: "https://github.com/siddarthan007/GYM-",
    tags: ["tracker", "web"],
  },
];

export const EDUCATION = [
  {
    addr: "0x07D8",
    period: "2008 — 2021",
    school: "Vidya Bardan English School",
    place: "Phidim, Panchthar",
    detail: "Grade 01 — 10 · Primary to Secondary",
    status: "COMPLETE",
    progress: 100,
  },
  {
    addr: "0x07E5",
    period: "2021 — 2023",
    school: "Global School of Science",
    place: "Mid-Baneshwor, Kathmandu",
    detail: "+2 Science · Higher Secondary",
    status: "COMPLETE",
    progress: 100,
  },
  {
    addr: "0x07F3",
    period: "2023 — 2027",
    school: "Thapar Institute of Engineering & Technology",
    place: "Patiala, Punjab",
    detail: "B.E. Computer Science & Engineering",
    status: "IN PROGRESS",
    progress: 75,
  },
];

export const DOMAINS = [
  {
    slot: "SLOT_A",
    title: "AI / ML",
    glyph: "◈",
    body: "Neural nets, LLM tooling, diffusion models, code intelligence. From CNNs on city sounds to MCP servers for AI agents.",
    chips: ["PyTorch", "LLMs", "CNNs", "MCP"],
  },
  {
    slot: "SLOT_B",
    title: "Web Design",
    glyph: "▣",
    body: "Interfaces that respect the grid and break it on purpose. Typography-first, motion-rich, pixel-obsessed front-ends.",
    chips: ["React", "TypeScript", "Svelte", "Motion"],
  },
  {
    slot: "SLOT_C",
    title: "Flutter",
    glyph: "◭",
    body: "Cross-platform apps with native feel — plus the Dart packages underneath them, from lyrics engines to API clients.",
    chips: ["Dart", "Flutter", "Packages"],
  },
  {
    slot: "SLOT_D",
    title: "React Native / Kotlin",
    glyph: "▤",
    body: "Mobile end-to-end: React Native for speed, Kotlin when the metal matters. Real-time streams, offline-first data.",
    chips: ["RN", "Kotlin", "SSE"],
  },
];

export const SOCIALS = [
  { label: "GITHUB", handle: "siddarthan007", url: "https://github.com/siddarthan007" },
  { label: "LINKEDIN", handle: "siddartha-nepal", url: "https://www.linkedin.com/in/siddartha-nepal-49792a263/" },
  { label: "INSTAGRAM", handle: "@siddarthan007", url: "https://instagram.com/siddarthan007" },
  { label: "WEB", handle: "siddarthanepal.com.np", url: "https://siddarthanepal.com.np/" },
];

export const HERO_LINES = [
  "training machines to think.",
  "designing interfaces that feel alive.",
  "shipping Flutter apps from the hills.",
  "writing Rust so the bugs stay afraid.",
  "debugging life, one line at a time.",
];

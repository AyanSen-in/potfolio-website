import type { ExplorationTopic, ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Ayan Sen',
  wordmark: 'AYAN SEN',
  monogram: 'AS',
  roleLabel: 'PYTHON · SOFTWARE · AI · AUTOMATION',
  location: 'West Bengal, India',
  headlineLines: [
    'BUILDING WITH CODE.',
    'EXPLORING THE POSSIBILITIES OF AI.',
  ],
  heroIntro:
    "I'm Ayan Sen, a developer interested in Python, software development, AI systems and automation. I learn by building practical projects, experimenting with tools and understanding how technology works.",
  heroCapabilities: [
    'PYTHON DEVELOPMENT',
    'AI & AGENT EXPERIMENTS',
    'AUTOMATION',
  ],
  summaryPanelBio:
    'Undergraduate physics student building practical software in Python, web tooling, and local AI workflows through hands-on experimentation.',
  summaryMetadata: [
    { label: 'Focus', value: 'Python, Web & AI Workflows' },
    { label: 'Education', value: 'B.Sc. Physics (2026 — 2030)' },
    { label: 'Location', value: 'West Bengal, India' },
    {
      label: 'GitHub',
      value: 'github.com/AyanSen-in',
      href: 'https://github.com/AyanSen-in',
    },
  ],
  focusStripTitle: 'CURRENTLY BUILDING WITH',
  focusStripItems: [
    'Python & CLI Tooling',
    'Django Web Architecture',
    'Local RAG & Ollama',
    'HTML · CSS · TypeScript',
  ],
  aboutTitle: 'Learning by building and inspecting how systems work.',
  aboutParagraphs: [
    "I'm a developer focused on learning through building. My interests include Python, backend development, artificial intelligence, AI agents and automation.",
    'I enjoy understanding how tools and systems work beneath the surface, then applying that knowledge to practical projects. My approach is to experiment, read documentation, build small versions, identify problems and improve the implementation.',
    "I'm continuing to strengthen my software engineering foundations while exploring how AI can be used to create useful products and workflows.",
  ],
  workflowPrinciples: [
    {
      step: '01',
      title: 'Read & Deconstruct',
      detail:
        'Start from official documentation and minimal examples to understand data flow and constraints before adding abstractions.',
    },
    {
      step: '02',
      title: 'Build Small Versions',
      detail:
        'Turn concepts into focused CLI tools, scripts, or web prototypes that can be run, tested, and debugged locally.',
    },
    {
      step: '03',
      title: 'Iterate & Refine',
      detail:
        'Identify edge cases, compatibility issues, and structural gaps, then clean up the implementation step by step.',
    },
  ],
  education: {
    programme: 'B.Sc. Physics',
    format: '4-Year Undergraduate Programme',
    period: '2026 — 2030',
    stage: 'First-year undergraduate student',
    location: 'West Bengal, India',
    notes:
      'Studying undergraduate physics alongside independent software development, Python programming, and applied AI experimentation.',
  },
  contact: {
    heading: 'HAVE A PROJECT OR AN IDEA?',
    message:
      "I'm interested in connecting with people who enjoy building useful things with software and exploring practical applications of AI. Feel free to reach out.",
  },
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/AyanSen-in',
      url: 'https://github.com/AyanSen-in',
      platform: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/ayanseninf',
      url: 'https://www.linkedin.com/in/ayanseninf/',
      platform: 'linkedin',
    },
  ],
};

export const explorationTopics: ExplorationTopic[] = [
  {
    title: 'Machine Learning Fundamentals',
    stage: 'Learning',
    note: 'Core concepts, exploratory data analysis, and foundational workflows.',
  },
  {
    title: 'AI Agents & Tool Calling',
    stage: 'Exploring',
    note: 'How LLM message systems invoke structured functions and tools reliably.',
  },
  {
    title: 'Context Engineering & RAG',
    stage: 'Building',
    note: 'Retrieval pipelines, chunking strategies, and grounding local model outputs.',
  },
  {
    title: 'Local Models (llama.cpp / GGUF)',
    stage: 'Exploring',
    note: 'Practical constraints and trade-offs when running small models locally.',
  },
  {
    title: 'SQL, Databases & Backend Architecture',
    stage: 'Learning',
    note: 'Relational schema design, Django models, and FastAPI service patterns.',
  },
  {
    title: 'Python Packaging & Project Structure',
    stage: 'Learning',
    note: 'Organising multi-module Python codebases cleanly beyond single scripts.',
  },
];

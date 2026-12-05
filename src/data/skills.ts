import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Core languages used across coursework, scripts, and web projects.',
    items: [
      {
        name: 'Python',
        level: 'Used in projects',
        context: 'Primary language for CLI tools, automation, RAG experiments, and Django.',
        isPractical: true,
      },
      {
        name: 'C',
        level: 'Academic practice',
        context: 'College practical exercises and foundational programming logic.',
        isPractical: true,
      },
      {
        name: 'JavaScript',
        level: 'Learning',
        context: 'Frontend scripting and interactive browser fundamentals.',
        isPractical: false,
      },
      {
        name: 'TypeScript',
        level: 'Used in this project',
        context: 'Strict data modelling and React component typing for this portfolio.',
        isPractical: true,
      },
    ],
  },
  {
    id: 'web',
    title: 'Web & Backend',
    description: 'Technologies for building structured interfaces and server-rendered sites.',
    items: [
      {
        name: 'HTML',
        level: 'Used in projects',
        context: 'Semantic document structure across Django and static web builds.',
        isPractical: true,
      },
      {
        name: 'CSS',
        level: 'Used in projects',
        context: 'Responsive layout, custom properties, and accessible theme systems.',
        isPractical: true,
      },
      {
        name: 'Django',
        level: 'Used in projects',
        context: 'App structure, admin configuration, and content-oriented web work.',
        isPractical: true,
      },
      {
        name: 'React',
        level: 'Used in this project',
        context: 'Component composition and typed UI architecture for this site.',
        isPractical: true,
      },
      {
        name: 'FastAPI',
        level: 'Learning',
        context: 'Next step for typed Python APIs and lightweight backend services.',
        isPractical: false,
      },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data Experiments',
    description: 'Tools explored in local LLM prototypes and small data interfaces.',
    items: [
      {
        name: 'LangChain',
        level: 'Experimented with',
        context: 'Chaining local retrieval and model prompts in Python experiments.',
        isPractical: true,
      },
      {
        name: 'Ollama',
        level: 'Experimented with',
        context: 'Running open-weight language models locally for RAG testing.',
        isPractical: true,
      },
      {
        name: 'RAG Workflows',
        level: 'Experimented with',
        context: 'Vector indexing and retrieval-augmented responses over local files.',
        isPractical: true,
      },
      {
        name: 'Streamlit',
        level: 'Used in projects',
        context: 'Rapid Python web UI for the AI Terminology Explorer prototype.',
        isPractical: true,
      },
      {
        name: 'Gemini API',
        level: 'Exploring',
        context: 'Exploring structured responses and Python agent workflows.',
        isPractical: false,
      },
      {
        name: 'Machine Learning',
        level: 'Learning',
        context: 'Studying core concepts and exploratory data analysis.',
        isPractical: false,
      },
      {
        name: 'AI Agents',
        level: 'Exploring',
        context: 'Tool-calling patterns, message loops, and context handling.',
        isPractical: false,
      },
    ],
  },
  {
    id: 'tooling',
    title: 'Developer Tools',
    description: 'Everyday workflow tools for version control, environments, and data.',
    items: [
      {
        name: 'Git & GitHub',
        level: 'Used in projects',
        context: 'Version control, repository management, and incremental commits.',
        isPractical: true,
      },
      {
        name: 'VS Code',
        level: 'Used in projects',
        context: 'Primary code editor and debugging environment.',
        isPractical: true,
      },
      {
        name: 'Python venv & pip',
        level: 'Used in projects',
        context: 'Isolated dependency management for Python projects.',
        isPractical: true,
      },
      {
        name: 'Command Line',
        level: 'Used in projects',
        context: 'Running scripts, git workflows, and local development servers.',
        isPractical: true,
      },
      {
        name: 'JSON Data Storage',
        level: 'Used in projects',
        context: 'Lightweight structured persistence for small Python applications.',
        isPractical: true,
      },
    ],
  },
];

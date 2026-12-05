import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'local-ai-agent-rag',
    index: '01',
    title: 'Local AI Agent with RAG',
    summary:
      'A local AI assistant experiment exploring retrieval-augmented generation with Python and locally hosted language models.',
    problem:
      'Querying personal reference material with local LLMs without relying on cloud APIs or external vector services.',
    description:
      'Structured into separate application and vector-store modules (`main.py` and `vector.py`) using LangChain and Ollama to index local context and answer grounded prompts on-device.',
    technologies: ['Python', 'Ollama', 'LangChain', 'RAG'],
    status: 'Experiment',
    featured: true,
    caseStudy: {
      overview:
        'An experimental Python assistant built to understand how retrieval-augmented generation works end-to-end when paired with locally running models via Ollama.',
      problem:
        'Standard local LLM prompts lack awareness of user-specific files. The goal was to attach a lightweight local retrieval step so the model answers using retrieved snippets rather than relying solely on weights.',
      approach:
        'Separated concerns between vector indexing (`vector.py`) and conversation/agent orchestration (`main.py`), using LangChain abstractions on top of local Ollama inference.',
      implementationDetails: [
        'Separated document embedding and vector retrieval setup in `vector.py` from the interactive query loop in `main.py`.',
        'Connected local model inference through Ollama so prompts run entirely on the local machine.',
        'Tested agent and tool-calling patterns with LangChain to explore how retrieved context integrates with prompt templates.',
      ],
      challengesAndLessons: [
        'Encountered and debugged LangChain `create_tool_calling_agent` compatibility issues across API versions and local model capabilities.',
        'Learned how strongly retrieval quality and prompt formatting affect small local models compared to large hosted models.',
      ],
      limitationsAndNextSteps: [
        'Experimental prototype rather than a packaged production tool.',
        'Next steps include standardising supported document loaders and documenting reproducible local setup steps.',
      ],
    },
  },
  {
    id: 'ai-terminology-explorer',
    index: '02',
    title: 'AI Terminology Explorer',
    summary:
      'A small web application built with Python and Streamlit for browsing and clarifying artificial intelligence concepts through a clean interface.',
    problem:
      'AI and machine learning documentation introduces overlapping jargon quickly for learners trying to connect terms to practical workflows.',
    description:
      'Uses Streamlit to turn Python data structures into an interactive lookup interface for exploring foundational AI terms without frontend boilerplate.',
    technologies: ['Python', 'Streamlit'],
    status: 'Experiment',
    featured: true,
    caseStudy: {
      overview:
        'A focused Streamlit prototype designed to organise and present common AI terminology in a quick-reference browser interface.',
      problem:
        'While studying AI agents, RAG, and machine learning fundamentals, keeping track of related concepts across scattered notes slows down learning.',
      approach:
        'Used Streamlit so the entire application—data organisation, filtering, and UI rendering—could be iterated quickly in pure Python.',
      implementationDetails: [
        'Organised terminology entries into structured Python data for straightforward lookup.',
        'Built an uncluttered Streamlit layout focused on readability and quick scanning.',
      ],
      challengesAndLessons: [
        'Practised separating content definitions from Streamlit rendering logic so new terms can be added cleanly.',
        'Observed the strengths and layout constraints of rapid Python UI frameworks compared to custom React/CSS.',
      ],
      limitationsAndNextSteps: [
        'Currently a local learning prototype with no public deployment.',
        'Could be expanded with category tagging and cross-linked examples from hands-on experiments.',
      ],
    },
  },
  {
    id: 'python-school-management',
    index: '03',
    title: 'Python School Management System',
    summary:
      'A Python application that organises school-related records using structured JSON-based data storage (`school_data.json`).',
    problem:
      'Practising persistent record management, structured schemas, and input handling in Python without introducing a full database server.',
    description:
      'Implements record organisation backed by a local `school_data.json` store, focusing on clean Python data structures and predictable file persistence.',
    technologies: ['Python', 'JSON'],
    status: 'In progress',
    featured: true,
    caseStudy: {
      overview:
        'A practical Python project built to model and manage school records using human-readable JSON file persistence.',
      problem:
        'In-memory scripts lose state as soon as execution ends. Storing structured entities in JSON provides a clear bridge between basic Python scripts and relational databases.',
      approach:
        'Designed a consistent JSON schema (`school_data.json`) alongside Python functions to read, update, and persist records safely.',
      implementationDetails: [
        'Structured record data in `school_data.json` for transparent inspection and portability.',
        'Practised modular Python functions for loading, modifying, and saving state back to disk.',
      ],
      challengesAndLessons: [
        'Learned the importance of handling missing files, malformed JSON, and invalid user inputs gracefully.',
        'Highlighted why relational databases (SQL) become important once concurrent writes or complex queries are needed.',
      ],
      limitationsAndNextSteps: [
        'File-based JSON persistence is suited for single-user local practice rather than multi-user deployment.',
        'Planned improvement: migrating storage to SQLite/SQL as part of ongoing backend learning.',
      ],
    },
  },
  {
    id: 'django-web-architecture',
    index: '04',
    title: 'Django Web Architecture',
    summary:
      'Web development work exploring Django project structure, admin workflows, templates, and planned site features.',
    problem:
      'Understanding how multi-app web frameworks organise routing, data models, templates, and administrative interfaces.',
    description:
      'Hands-on exploration covering Django blog patterns and structured restaurant site planning, combining Python backend routing with semantic HTML and CSS.',
    technologies: ['Python', 'Django', 'HTML', 'CSS'],
    status: 'In progress',
    featured: true,
    caseStudy: {
      overview:
        'Practical web development work focused on learning Django’s MVT architecture, app boundaries, admin panel customisation, and documentation-first planning.',
      problem:
        'Moving from standalone Python scripts to multi-page web applications requires clear separation between URL routing, data models, views, and templates.',
      approach:
        'Built and structured Django project/app layouts while documenting feature scope clearly before implementing complex functionality.',
      implementationDetails: [
        'Configured Django project and app directories, URL routing, and admin workflows.',
        'Paired Django templates with semantic HTML and CSS styling.',
        'Maintained structured project documentation separating implemented work from planned features.',
      ],
      challengesAndLessons: [
        'Gained clarity on how Django maps URLs to views and models, and how static assets and templates are resolved.',
        'Learned the value of keeping feature scope realistic while building foundational web projects.',
      ],
      limitationsAndNextSteps: [
        'Active learning work rather than a publicly hosted production site.',
        'Next steps include completing end-to-end database views and publishing cleaned-up code repositories.',
      ],
    },
  },
];

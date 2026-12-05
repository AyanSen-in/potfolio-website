# Ayan Sen — Personal Portfolio

A responsive, content-driven personal developer portfolio built with **React**, **TypeScript**, **Vite**, and **plain CSS**.

## Stack

- **Framework:** React 19
- **Language:** TypeScript (strict mode)
- **Bundler:** Vite
- **Styling:** Plain CSS with custom properties (`tokens.css`, `global.css`, `components.css`)
- **Icons:** `lucide-react`

## Scripts

```bash
npm install
npm run dev       # Start development server
npm run lint      # Run oxlint checks
npm run typecheck # Run TypeScript type checks
npm run build     # Type-check and build production bundle in dist/
npm run preview   # Preview production build locally
```

## Project Structure

```text
src/
├── components/   # Header, ThemeToggle, SectionHeading, ProjectCard, ProjectDetailModal, Footer
├── data/         # Typed portfolio content (navigation.ts, profile.ts, skills.ts, projects.ts)
├── hooks/        # useTheme.ts (dark/light persistence + system preference)
├── sections/     # Hero, About, Capabilities, Projects, Education, Contact
├── styles/       # tokens.css, global.css, components.css
├── types/        # portfolio.ts
├── App.tsx
└── main.tsx
```

## Updating Content

All visible copy, skills, and projects are stored in `src/data/`:

- Update personal details, education, exploration topics, and social links in `src/data/profile.ts`.
- Update skill categories and honest experience labels in `src/data/skills.ts`.
- Add verified repository URLs (`repositoryUrl`), live deployment URLs (`liveUrl`), or new projects in `src/data/projects.ts`.

## Deployment

Run `npm run build` to produce static files in `dist/`. Deploy `dist/` to Vercel, Netlify, or GitHub Pages.

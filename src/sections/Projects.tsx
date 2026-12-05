import { ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';
import type { Project } from '../types/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const sortedProjects = [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );

  const handleOpenCaseStudy = (project: Project, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Selected Projects"
          title="Practical builds and experiments"
          subtitle="Focused projects across Python, local AI retrieval, Streamlit tooling, and Django web structure—labelled honestly by current stage."
          titleId="projects-heading"
          aside={
            <a
              href="https://github.com/AyanSen-in"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          }
        />

        <div className="projects-grid">
          {sortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={handleOpenCaseStudy}
            />
          ))}
        </div>

        <div className="project-note">
          <p className="project-note-text">
            Additional coursework and practice scripts (including C programming practicals
            and small Python CLI utilities) are maintained on GitHub.
          </p>
          <a
            href="https://github.com/AyanSen-in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            <span>Browse @AyanSen-in</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseCaseStudy}
      />
    </section>
  );
}

import { ArrowUpRight, FileText } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project, trigger: HTMLButtonElement) => void;
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const isCompleted = project.status === 'Completed';

  return (
    <article className="project-card">
      <div>
        <div className="project-card-top">
          <span className="project-index">{project.index}</span>
          <span
            className={`status-badge ${
              isCompleted ? 'status-badge--practical' : 'status-badge--learning'
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>

        <p className="project-problem">
          <span className="project-problem-label">Focus / Problem</span>
          {project.problem}
        </p>
      </div>

      <div className="project-footer">
        <ul className="tech-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.technologies.map((tech) => (
            <li key={tech} className="tech-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-links">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
          >
            <FileText size={14} aria-hidden="true" />
            <span>Case Study</span>
          </button>

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              <span>Repository</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

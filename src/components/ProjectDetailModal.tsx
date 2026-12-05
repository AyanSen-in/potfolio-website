import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow">
              {project.index} / {project.status}
            </span>
            <h3 id="modal-project-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project case study"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">1. Overview</h4>
          <p className="modal-text">{project.caseStudy.overview}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">2. Problem / Motivation</h4>
          <p className="modal-text">{project.caseStudy.problem}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">3. Technical Approach</h4>
          <p className="modal-text">{project.caseStudy.approach}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">4. Key Implementation Details</h4>
          <ul className="modal-list">
            {project.caseStudy.implementationDetails.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">5. Challenges &amp; Lessons</h4>
          <ul className="modal-list">
            {project.caseStudy.challengesAndLessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">6. Current Limitations &amp; Next Steps</h4>
          <ul className="modal-list">
            {project.caseStudy.limitationsAndNextSteps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-heading">Technologies</h4>
          <ul className="tech-tags">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-actions">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <span>View Repository</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          <button type="button" className="btn btn--primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

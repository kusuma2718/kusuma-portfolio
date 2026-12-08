import { FolderGit2 } from 'lucide-react';
import Reveal from './Reveal';

/**
 * Reusable card for displaying a project's details and technology tags.
 */
export default function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal delay={delay} className="reveal--full">
      <article className="surface-card project-card">
        <div>
          <div className="project-card__top">
            <span className="project-card__index">{project.index}</span>
            <span className="project-card__category">
              <FolderGit2 size={14} aria-hidden="true" />
              {project.category}
            </span>
          </div>

          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>
        </div>

        <div className="project-card__tags" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

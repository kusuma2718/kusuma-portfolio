import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Projects section showcasing Kusuma's AI and Machine Learning projects.
 */
export default function Projects() {
  return (
    <section id="projects" className="section-block">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Selected"
          highlight="AI & ML Work"
          subtitle="Practical implementations across Natural Language Processing, time-series forecasting, text classification, and intelligent scheduling."
        />

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 60} />
          ))}
        </div>

        <Reveal delay={140}>
          <div className="projects__footer">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark"
            >
              <Github size={17} aria-hidden="true" />
              <span>Explore Repositories on GitHub</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

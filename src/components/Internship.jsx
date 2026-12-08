import { Briefcase } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Internship section highlighting Kusuma's Machine Learning internship at Future Interns.
 */
export default function Internship() {
  return (
    <section id="internship" className="section-block section-block--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Internship"
          title="Industry"
          highlight="Experience"
          subtitle="Applying Machine Learning concepts in a structured internship setting."
        />

        <Reveal>
          <article className="feature-lime-card internship-card">
            <div className="internship-card__header">
              <div className="internship-card__identity">
                <div className="internship-card__icon">
                  <Briefcase size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="internship-card__org">{INTERNSHIP.organization}</h3>
                  <p className="internship-card__role">{INTERNSHIP.role}</p>
                </div>
              </div>

              <span className="internship-card__badge">Machine Learning</span>
            </div>

            <p className="internship-card__summary">{INTERNSHIP.summary}</p>

            <div className="project-card__tags" aria-label="Internship focus areas">
              {INTERNSHIP.focusAreas.map((area) => (
                <span key={area} className="tech-tag">
                  {area}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

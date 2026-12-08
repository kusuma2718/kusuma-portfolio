import { GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Education section presenting degree, institution, and CGPA.
 */
export default function Education() {
  return (
    <section id="education" className="section-block">
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          highlight="Background"
          subtitle="Building a rigorous foundation in Computer Science, Artificial Intelligence, and Machine Learning."
        />

        <Reveal>
          <article className="surface-card education-card">
            <div className="education-card__main">
              <div className="education-card__icon">
                <GraduationCap size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="education-card__degree">{EDUCATION_DATA.degree}</h3>
                <p className="education-card__school">{EDUCATION_DATA.institution}</p>
                <p className="education-card__focus">{EDUCATION_DATA.focus}</p>
              </div>
            </div>

            <div className="cgpa-badge">
              <span className="cgpa-badge__label">CGPA</span>
              <span className="cgpa-badge__value">{EDUCATION_DATA.cgpa}</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

import { TECHNICAL_SKILLS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Technical Skills section displaying strictly C, Python, HTML, and CSS.
 */
export default function Skills() {
  return (
    <section id="skills" className="section-block section-block--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core"
          highlight="Languages"
          subtitle="Programming and web markup languages applied across academic coursework and technical projects."
        />

        <div className="skills-grid">
          {TECHNICAL_SKILLS.map((skill, index) => (
            <Reveal key={skill.name} delay={index * 60} className="reveal--full">
              <article className="surface-card skill-card">
                <div className="skill-card__top">
                  <div className="skill-card__code" aria-hidden="true">
                    {skill.code}
                  </div>
                  <span className="skill-card__category">{skill.category}</span>
                </div>
                <h3 className="skill-card__name">{skill.name}</h3>
                <p className="skill-card__desc">{skill.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

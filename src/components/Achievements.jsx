import { Award, Code2, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const ACHIEVEMENT_ICONS = [Trophy, Award, Code2];

/**
 * Achievements & Activities section showcasing hackathon milestones and project experience.
 */
export default function Achievements() {
  return (
    <section id="achievements" className="section-block">
      <div className="container">
        <SectionHeader
          eyebrow="Achievements & Activities"
          title="Hackathons &"
          highlight="Milestones"
          subtitle="Competitive hackathon participation and practical engineering experience."
        />

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = ACHIEVEMENT_ICONS[index % ACHIEVEMENT_ICONS.length];
            return (
              <Reveal key={item.id} delay={index * 70} className="reveal--full">
                <article className="surface-card achievement-card">
                  <div className="achievement-card__header">
                    <div className="icon-box">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="achievement-card__badge">{item.badge}</span>
                  </div>
                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

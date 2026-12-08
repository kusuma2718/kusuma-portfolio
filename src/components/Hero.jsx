import { BrainCircuit, Code2, Globe, Github, Linkedin } from 'lucide-react';
import { HERO_SKILLS_GROUPS, PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const GROUP_ICONS = {
  programming: Code2,
  web: Globe,
  interests: BrainCircuit,
};

/**
 * Full-screen editorial hero with introduction, icon-only social links, and skills dashboard.
 */
export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <Reveal className="hero__content">
          <div className="hero__accent-line" aria-hidden="true">
            <span className="hero__accent-bar" />
            <span className="hero__accent-dot" />
          </div>

          <h1 className="hero__title">
            <span className="hero__first-name">Kusuma</span>
            <span className="hero__last-name">Mupparaju</span>
          </h1>

          <p className="hero__role">
            Computer Science Student{' '}
            <span className="hero__role-sep" aria-hidden="true">
              |
            </span>{' '}
            AI &amp; Machine Learning Enthusiast
          </p>

          <p className="hero__description">{PROFILE.tagline}</p>

          <div className="hero__social-icons">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__icon-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="hero-skills-dashboard" aria-label="Skills overview">
            {HERO_SKILLS_GROUPS.map((group) => {
              const Icon = GROUP_ICONS[group.id] || Code2;
              return (
                <div
                  key={group.id}
                  className={`surface-card hero-skills-card ${
                    group.id === 'interests' ? 'hero-skills-card--wide' : ''
                  }`}
                >
                  <div className="hero-skills-card__header">
                    <span className="hero-skills-card__label">{group.category}</span>
                    <span className="hero-skills-card__icon" aria-hidden="true">
                      <Icon size={15} />
                    </span>
                  </div>

                  <div className="hero-skills-card__items">
                    {group.items.map((item) => (
                      <div key={item} className="hero-skill-item">
                        <span className="hero-skill-item__dot" aria-hidden="true" />
                        <span className="hero-skill-item__name">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

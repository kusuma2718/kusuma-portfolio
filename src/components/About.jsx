import { BrainCircuit, Lightbulb, Wrench } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const HIGHLIGHT_ICONS = [BrainCircuit, Lightbulb, Wrench];

/**
 * About Me section detailing academic background, AI/ML interests, and problem-solving mindset.
 */
export default function About() {
  return (
    <section id="about" className="section-block section-block--alt">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Passionate about"
          highlight="Intelligent Solutions"
          subtitle="Combining strong Computer Science fundamentals with AI and Machine Learning to address practical, real-world challenges."
        />

        <div className="about__grid">
          <Reveal className="reveal--full">
            <article className="surface-card about__story">
              <div className="about__story-body">
                <header className="about__story-header">
                  <span className="about__story-accent" aria-hidden="true" />
                  <h3 className="about__story-title">About Me</h3>
                </header>

                <div className="about__paragraphs">
                  {ABOUT_CONTENT.paragraphs.map((text, index) => (
                    <p key={index}>{text}</p>
                  ))}
                </div>
              </div>

              <footer className="about__story-footer" aria-label="Academic summary">
                <span className="about__meta-item">{PROFILE.title}</span>
                <span className="about__meta-sep" aria-hidden="true">
                  &bull;
                </span>
                <span className="about__meta-item">{PROFILE.institution}</span>
              </footer>
            </article>
          </Reveal>

          <Reveal delay={90} className="reveal--full">
            <div className="about__highlights-group">
              {ABOUT_CONTENT.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <article key={item.title} className="about-feature-card">
                    <div className="about-feature-card__icon">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <div className="about-feature-card__content">
                      <h3 className="about-feature-card__title">
                        <span>{item.title}</span>
                      </h3>
                      <p className="about-feature-card__desc">{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

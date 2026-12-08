import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CONTACT_ICONS = {
  github: Github,
  linkedin: Linkedin,
};

/**
 * Contact section featuring verified external GitHub and LinkedIn links.
 */
export default function Contact() {
  return (
    <section id="contact" className="section-block section-block--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let's"
          highlight="Connect"
          subtitle="Open to hackathon collaborations, Machine Learning internships, and technology discussions."
        />

        <Reveal>
          <div className="surface-card contact-box">
            <div>
              <h3 className="contact-box__title">
                Ready to collaborate on AI &amp; ML opportunities
              </h3>
              <p className="contact-box__text">
                Feel free to explore my code repositories on GitHub or connect with me on
                LinkedIn regarding internships, hackathons, and technical projects.
              </p>
            </div>

            <div className="contact-links">
              {CONTACT_LINKS.map((item) => {
                const Icon = CONTACT_ICONS[item.id] || Github;
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-card"
                  >
                    <div className="contact-link-card__left">
                      <div className="icon-box">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="contact-link-card__label">{item.label}</div>
                        <div className="contact-link-card__handle">{item.handle}</div>
                        <p className="contact-link-card__desc">{item.description}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="contact-link-card__arrow"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import Reveal from './Reveal';

/**
 * Reusable editorial section header with optional lime-highlighted phrase.
 */
export default function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <Reveal className="section-header">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title}
        {highlight && (
          <>
            {' '}
            <span className="heading-highlight">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

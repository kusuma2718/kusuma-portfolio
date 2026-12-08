import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal wrapper using IntersectionObserver with viewport fallback.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;

    const checkInView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60 && rect.bottom >= -60) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
    );

    observer.observe(node);
    window.addEventListener('hashchange', checkInView);
    window.addEventListener('scroll', checkInView, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', checkInView);
      window.removeEventListener('scroll', checkInView);
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

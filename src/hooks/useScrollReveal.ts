import { useEffect } from 'react';

export function useScrollReveal(triggerKey: string | number) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    const revealVisibleOrPassed = () => {
      const cutoff = window.innerHeight * 0.98;
      nodes.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff && rect.bottom >= -120) {
          el.classList.add('is-revealed');
        }
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
    );

    nodes.forEach((el) => {
      el.classList.remove('is-revealed');
      observer.observe(el);
    });

    const timer = window.setTimeout(revealVisibleOrPassed, 80);
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', revealVisibleOrPassed);
      observer.disconnect();
    };
  }, [triggerKey]);
}

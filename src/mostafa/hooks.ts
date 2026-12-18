import React from 'react';

/**
 * Reveals `[data-reveal]` descendants with a single IntersectionObserver.
 * Falls back to showing everything immediately when reduced motion is
 * requested or IntersectionObserver is unavailable, so content is never lost.
 */
export function useReveal(rootRef: React.RefObject<HTMLElement | null>): void {
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    const revealAll = () => nodes.forEach((node) => node.classList.add('is-visible'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 },
    );

    nodes.forEach((node) => observer.observe(node));

    // Safety net for constrained embedded browsers: never leave copy hidden.
    const fallback = window.setTimeout(() => {
      nodes.forEach((node) => {
        if (node.classList.contains('is-visible')) return;
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.05) node.classList.add('is-visible');
      });
    }, 1500);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [rootRef]);
}

/** Tracks whether the page has scrolled far enough to condense the header. */
export function useScrolled(offset = 14): boolean {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return scrolled;
}

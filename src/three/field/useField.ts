import { useEffect, useRef, useState } from 'react';

/** WebGL is present and the user has not asked for reduced motion. */
export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/**
 * One place for the three questions every field asks: can we render, is the
 * field on screen, and is this a small screen. Rendering stops when the field
 * leaves the viewport, so four scenes on one page cost one scene at a time.
 */
export function useField(ref: React.RefObject<HTMLElement | null>) {
  const [live, setLive] = useState(false);
  const [inView, setInView] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setLive(hasWebGL() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const query = window.matchMedia('(max-width: 819px)');
    setCompact(query.matches);
    const onChange = () => setCompact(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '220px 0px',
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return { live, inView, compact };
}

/**
 * True once an element has come near the viewport. Used to delay loading
 * heavy scenes until the visitor is about to reach them.
 */
export function useNearViewport(
  ref: React.RefObject<HTMLElement | null>,
  rootMargin = '280px 0px',
) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return near;
}

/**
 * Scroll progress of an element through the viewport, written once per frame
 * into a ref. The scenes read the ref inside their own frame loop, so scroll
 * never triggers a React render.
 */
export function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const progress = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight * 0.35);
      progress.current = Math.min(1, Math.max(0, -rect.top / span));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);

  return progress;
}

/** Escape closes a selection. */
export function useEscape(active: boolean, close: () => void) {
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, close]);
}

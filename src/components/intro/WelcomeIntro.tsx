import React from 'react';
import { siteConfig } from '@/data/portfolio';
import { Starfield } from '@/components/ui/Starfield';
import '@/styles/welcome.css';

/**
 * First-visit welcome: a night sky with twinkling stars, the name and the role.
 * The name then flies into the header brand and the sky lifts away.
 * It plays once per browser session and can be skipped at any time.
 */

const SEEN_KEY = 'es-intro-seen';
const HOLD_MS = 2600;
const FLIGHT_MS = 1050;

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function shouldPlay() {
  if (typeof document === 'undefined') return false;
  if (document.documentElement.classList.contains('wi-done')) return false;
  try {
    if (window.sessionStorage.getItem(SEEN_KEY)) return false;
  } catch {
    // Private modes can block storage; the intro still plays.
  }
  if (prefersReducedMotion()) return false;
  const hash = window.location.hash.replace('#', '');
  return !hash || hash === 'hero';
}

type Phase = 'playing' | 'flying' | 'gone';

export function WelcomeIntro() {
  const [phase, setPhase] = React.useState<Phase>(() => (shouldPlay() ? 'playing' : 'gone'));

  const nameRef = React.useRef<HTMLParagraphElement>(null);
  const skyRef = React.useRef<HTMLDivElement>(null);
  const fadeRefs = React.useRef<Array<HTMLElement | null>>([]);
  const dismissedRef = React.useRef(false);
  const aliveRef = React.useRef(true);
  const fallbackTimer = React.useRef<number | null>(null);
  const previousBrand = React.useRef('');

  const finish = React.useCallback(() => {
    if (!aliveRef.current) return;
    if (fallbackTimer.current !== null) {
      window.clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }
    document.documentElement.classList.remove('wi-active');
    document.documentElement.classList.add('wi-done');

    const brand = document.querySelector<HTMLElement>('[data-brand-name]');
    if (brand) brand.style.opacity = previousBrand.current;

    setPhase('gone');
  }, []);

  const dismiss = React.useCallback(
    (immediate = false) => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;

      if (immediate || prefersReducedMotion()) {
        finish();
        return;
      }

      setPhase('flying');

      const name = nameRef.current;
      const target = document.querySelector<HTMLElement>('[data-brand-name]');
      const sky = skyRef.current;
      const fades = fadeRefs.current.filter((el): el is HTMLElement => Boolean(el));

      if (!name || !target || !sky || typeof name.animate !== 'function') {
        finish();
        return;
      }

      // Cancel the CSS reveal so the measured box is the settled layout box.
      name.style.animation = 'none';
      name.style.opacity = '1';
      name.style.filter = 'none';

      const from = name.getBoundingClientRect();
      const to = target.getBoundingClientRect();

      if (!from.width || !from.height || !to.width) {
        finish();
        return;
      }

      const scale = to.width / from.width;
      const x = to.left - from.left;
      const y = to.top + to.height / 2 - (from.top + (from.height * scale) / 2);

      name.style.transformOrigin = '0 0';
      const flight = name.animate(
        [
          { transform: 'translate(0, 0) scale(1)' },
          { transform: `translate(${x}px, ${y}px) scale(${scale})` },
        ],
        { duration: FLIGHT_MS, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' },
      );

      for (const element of fades) {
        element.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: FLIGHT_MS * 0.35,
          easing: 'ease-out',
          fill: 'forwards',
        });
      }

      sky.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FLIGHT_MS * 0.8,
        delay: FLIGHT_MS * 0.2,
        easing: 'ease-in-out',
        fill: 'forwards',
      });

      flight.onfinish = finish;
      fallbackTimer.current = window.setTimeout(finish, FLIGHT_MS + 350);
    },
    [finish],
  );

  // Hide the real header brand while the intro name is still on screen.
  React.useLayoutEffect(() => {
    aliveRef.current = true;
    if (phase === 'gone') return;

    const root = document.documentElement;
    root.classList.add('wi-active');

    const brand = document.querySelector<HTMLElement>('[data-brand-name]');
    if (brand) {
      previousBrand.current = brand.style.opacity;
      brand.style.opacity = '0';
    }

    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Best effort only.
    }

    // The page behind stays where it is: the overlay is fixed and swallows
    // wheel and touch, so we never change the document scroll style.
    return () => {
      aliveRef.current = false;
      root.classList.remove('wi-active');
      if (brand) brand.style.opacity = previousBrand.current;
      if (fallbackTimer.current !== null) {
        window.clearTimeout(fallbackTimer.current);
        fallbackTimer.current = null;
      }
    };
    // Runs once for the lifetime of the overlay.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-dismiss after the reveal has had time to land.
  React.useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setTimeout(() => {
      (document.fonts?.ready ?? Promise.resolve())
        .then(() => {
          if (!dismissedRef.current) dismiss();
        })
        .catch(() => dismiss());
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [dismiss, phase]);

  React.useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dismiss, phase]);

  // Keep the page still while the overlay is up, without touching body styles.
  React.useEffect(() => {
    if (phase === 'gone') return;
    const block = (event: Event) => event.preventDefault();
    document.addEventListener('wheel', block, { passive: false });
    document.addEventListener('touchmove', block, { passive: false });
    return () => {
      document.removeEventListener('wheel', block);
      document.removeEventListener('touchmove', block);
    };
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`wi${phase === 'flying' ? ' wi--flying' : ''}`}
      onClick={() => dismiss()}
      role="dialog"
      aria-modal="true"
      aria-label={`Welcome to ${siteConfig.name}'s portfolio`}
    >
      <div ref={skyRef} className="wi-sky" aria-hidden="true">
        <div className="wi-night" />
        <Starfield className="wi-stars" count={90} seed={11} shootingStarCount={5} />
        <div className="wi-horizon" />
      </div>

      <div className="wi-stack">
        <p ref={nameRef} className="wi-name">
          {siteConfig.name}
        </p>
        <p
          ref={(el) => {
            fadeRefs.current[0] = el;
          }}
          className="wi-title"
        >
          A {siteConfig.title}
        </p>
        <span
          ref={(el) => {
            fadeRefs.current[1] = el;
          }}
          className="wi-rule"
          aria-hidden="true"
        />
      </div>

      <button
        type="button"
        ref={(el) => {
          fadeRefs.current[2] = el;
        }}
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
        className="wi-skip"
      >
        Skip intro
      </button>
    </div>
  );
}

import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Small moving pieces for the board: chalk dust that drifts up the screen and
 * a progress line that draws itself as you scroll. Both are decoration only,
 * so they stay out of the accessibility tree and stop when motion is reduced.
 */

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

interface Speck {
  id: number;
  left: number;
  top: number;
  size: number;
  drift: number;
  delay: number;
  duration: number;
  opacity: number;
  shape: 'dot' | 'diamond' | 'plus';
  tone: string;
}

const tones = ['var(--chalk)', 'var(--chalk-yellow)', 'var(--chalk-blue)', 'var(--chalk-pink)'];

export function ChalkDrift({ count = 22, seed = 3 }: { count?: number; seed?: number }) {
  const specks = React.useMemo(() => {
    const random = seeded(seed);
    return Array.from({ length: count }, (_, index): Speck => ({
      id: index,
      left: random() * 100,
      top: random() * 100,
      size: 2 + random() * 4,
      drift: (random() - 0.5) * 90,
      delay: random() * 18,
      duration: 18 + random() * 22,
      opacity: 0.12 + random() * 0.3,
      shape: (['dot', 'dot', 'diamond', 'plus'] as const)[Math.floor(random() * 4)],
      tone: tones[Math.floor(random() * tones.length)],
    }));
  }, [count, seed]);

  return (
    <div className="chalk-drift" aria-hidden="true">
      {specks.map((speck) => (
        <span
          key={speck.id}
          className={`drift-speck drift-speck--${speck.shape}`}
          style={
            {
              left: `${speck.left}%`,
              top: `${speck.top}%`,
              width: `${speck.size}px`,
              height: `${speck.size}px`,
              color: speck.tone,
              animationDelay: `${-speck.delay}s`,
              animationDuration: `${speck.duration}s`,
              '--drift-x': `${speck.drift}px`,
              '--drift-o': `${speck.opacity}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const reduced = useReducedMotion();

  if (reduced) return null;

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

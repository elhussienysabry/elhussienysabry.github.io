import React from 'react';

/**
 * A small seeded night sky: twinkling stars and a few shooting stars.
 * The seed keeps the same sky on every render, so nothing jumps.
 */

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

interface StarfieldProps {
  count?: number;
  seed?: number;
  shootingStarCount?: number;
  className?: string;
}

export function Starfield({ count = 70, seed = 7, shootingStarCount = 3, className }: StarfieldProps) {
  const stars = React.useMemo(() => {
    const random = seeded(seed);
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      left: random() * 100,
      top: random() * 100,
      size: 0.7 + random() * 1.9,
      delay: random() * 6,
      duration: 2.6 + random() * 3.8,
      opacity: 0.25 + random() * 0.75,
    }));
  }, [count, seed]);

  const shooters = React.useMemo(() => {
    const random = seeded(seed * 31 + 7);
    return Array.from({ length: shootingStarCount }, (_, index) => ({
      id: index,
      left: random() * 55,
      top: 2 + random() * 45,
      delay: 1.2 + index * 2.8 + random() * 1.4,
      duration: 1.4 + random() * 1.1,
    }));
  }, [seed, shootingStarCount]);

  return (
    <div className={className ? `starfield ${className}` : 'starfield'} aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="starfield-star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

      {shooters.map((shooter) => (
        <span
          key={`shoot-${shooter.id}`}
          className="starfield-shoot"
          style={{
            left: `${shooter.left}%`,
            top: `${shooter.top}%`,
            animationDelay: `${shooter.delay}s`,
            animationDuration: `${shooter.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

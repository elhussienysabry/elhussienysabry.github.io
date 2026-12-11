import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionProps {
  id: string;
  index: string;
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Section frame: an index, a kicker, a serif title and a right-hand catalogue
 * note. Every section shares it, so the page reads as one document.
 */
export function Section({
  id,
  index,
  kicker,
  title,
  lede,
  meta,
  children,
  className = '',
}: SectionProps) {
  const reduced = useReducedMotion();

  return (
    <section id={id} className={`sec ${className}`}>
      <div className="shell">
        <motion.header
          className="sec-head"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="sec-num">§ {index}</p>
          <div>
            <p className="sec-kicker">{kicker}</p>
            <h2 className="sec-title">{title}</h2>
            {lede && <p className="sec-lede">{lede}</p>}
          </div>
          {meta && <p className="sec-meta">{meta}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  );
}

export function FadeInView({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
}) {
  const reduced = useReducedMotion();
  const offset = {
    up: { y: 18 },
    down: { y: -18 },
    left: { x: 18 },
    right: { x: -18 },
  };

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, ...offset[direction] }}
      whileInView={reduced ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Badge({
  children,
  className = '',
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-line-strong px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted ${className}`}
    >
      {children}
    </span>
  );
}

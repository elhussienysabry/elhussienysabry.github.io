import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  meta?: React.ReactNode;
}

interface SectionProps extends SectionHeaderProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Section header: an index, a kicker, a display title and a catalogue note.
 * The title rises out of a mask when the header enters the viewport. Variants
 * live on the header, because a clipped child never reports an intersection.
 * Exported on its own so a section can leave the shell for a full-bleed band.
 */
export function SectionHeader({ index, kicker, title, lede, meta }: SectionHeaderProps) {
  const reduced = useReducedMotion();

  return (
    <motion.header
      className="sec-head"
      initial={reduced ? false : 'hidden'}
      whileInView={reduced ? undefined : 'show'}
      viewport={{ once: true, margin: '-80px' }}
    >
          <motion.p
            className="sec-num"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
          >
            § {index}
          </motion.p>
          <div>
            <motion.p
              className="sec-kicker"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
            >
              {kicker}
            </motion.p>
            <h2 className="sec-title">
              <span className="sec-title-in">
                <motion.span
                  variants={{
                    hidden: { y: '105%' },
                    show: {
                      y: '0%',
                      transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                >
                  {title}
                </motion.span>
              </span>
            </h2>
            {lede && (
              <motion.p
                className="sec-lede"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.12 } },
                }}
              >
                {lede}
              </motion.p>
            )}
          </div>
          {meta && (
            <motion.p
              className="sec-meta"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, delay: 0.1 } } }}
            >
              {meta}
            </motion.p>
          )}
    </motion.header>
  );
}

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
  return (
    <section id={id} className={`sec ${className}`}>
      <div className="shell">
        <SectionHeader index={index} kicker={kicker} title={title} lede={lede} meta={meta} />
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

import React from 'react';

/**
 * Hand-drawn SVG furniture for the sketchbook layout. Everything here is
 * drawn with a single chalk/ink stroke so it inherits the surrounding colour
 * and never looks like a stock icon set.
 */

const ink = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function ChalkDoodles() {
  const ref = React.useRef<HTMLDivElement>(null);

  // The drawings lean a few pixels toward the pointer, like chalk on a board
  // that you are standing in front of. Reduced motion keeps them still.
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      node.style.setProperty('--shift-x', `${x.toFixed(2)}px`);
      node.style.setProperty('--shift-y', `${y.toFixed(2)}px`);
    };
    const onMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth - 0.5) * 16;
      y = (event.clientY / window.innerHeight - 0.5) * 10;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="doodles" ref={ref} aria-hidden="true">
      <svg className="doodle doodle--bulb" viewBox="0 0 110 130" {...ink}>
        <path d="M55 18c-19 0-31 13-31 29 0 11 6 17 11 24 3 4 5 8 5 13h30c0-5 2-9 5-13 5-7 11-13 11-24 0-16-12-29-31-29Z" />
        <path d="M43 98h24M46 108h18M50 118h10" />
        <path d="M45 62c2-9 6-14 10-14s8 5 10 14" />
        <path d="M55 54v18" />
        <path d="M22 30 12 22M88 30l10-8M55 6V-3M18 52H6M104 52h-12" />
      </svg>

      <svg className="doodle doodle--cloud" viewBox="0 0 150 80" {...ink}>
        <path d="M28 62c-9 0-16-6-16-14s7-14 16-14c1-12 11-21 24-21 11 0 20 6 23 16 4-4 9-6 15-6 11 0 20 8 20 19 0 11-9 20-20 20Z" />
      </svg>

      <svg className="doodle doodle--network" viewBox="0 0 130 110" {...ink}>
        <circle cx="24" cy="24" r="11" />
        <circle cx="102" cy="34" r="9" />
        <circle cx="48" cy="88" r="10" />
        <path d="M34 29l58 3M31 34l12 44M92 42 55 81" strokeDasharray="3 6" />
      </svg>

      <svg className="doodle doodle--sine" viewBox="0 0 180 80" {...ink}>
        <path d="M4 42h172M12 72V10" strokeDasharray="2 7" />
        <path d="M12 42c12-30 26-30 38 0s26 30 38 0 26-30 38 0 26 30 38 0" />
        <text x="146" y="20" fill="currentColor" stroke="none" fontSize="14" fontFamily="inherit">
          sin x
        </text>
      </svg>

      <svg className="doodle doodle--code" viewBox="0 0 130 60" {...ink}>
        <path d="m38 12-26 18 26 18M92 12l26 18-26 18M76 6 54 54" />
      </svg>

      <svg className="doodle doodle--plane" viewBox="0 0 120 100" {...ink}>
        <path d="M8 52 108 14 76 90 50 62Z" />
        <path d="M50 62 108 14M50 62l-6 24 14-14" />
        <path d="M10 82c14-4 24-2 34 4" strokeDasharray="2 6" />
      </svg>

      <svg className="doodle doodle--orbit" viewBox="0 0 120 100" {...ink}>
        <circle cx="60" cy="50" r="17" />
        <ellipse cx="60" cy="50" rx="48" ry="15" transform="rotate(-18 60 50)" strokeDasharray="3 6" />
        <circle cx="108" cy="34" r="4" fill="currentColor" stroke="none" />
      </svg>

      <svg className="doodle doodle--equation" viewBox="0 0 170 60" {...ink}>
        <text
          x="6"
          y="42"
          fill="currentColor"
          stroke="none"
          fontSize="30"
          fontFamily="'Patrick Hand', cursive"
          transform="rotate(-4 6 42)"
        >
          E = mc²
        </text>
        <path d="M6 52c28 6 68 6 120-2" strokeDasharray="2 7" />
      </svg>

      <p className="doodle doodle--ship">ship it!</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Project sketches — one little drawing per project, so the work cards read   */
/* like pages from a notebook instead of a generic portfolio grid.             */
/* -------------------------------------------------------------------------- */

const red = '#b65a3f';
const green = '#3c7058';
const gold = '#c39a3a';
const blue = '#4a6c8c';

export function ProjectSketch({ id }: { id: string }) {
  if (id === 'mizan') {
    return (
      <svg viewBox="0 0 360 190" role="img" aria-label="Sketch of Orders, Payments, Gateway Settlements and Bank Transactions. Two boundaries are matched; bank matching remains deferred.">
        <g {...ink} opacity="0.85">
          {[
            ['orders', 18, blue],
            ['payments', 106, green],
            ['settlements', 194, gold],
            ['bank', 282, red],
          ].map(([label, x, color]) => (
            <g key={String(label)}>
              <rect x={Number(x)} y="24" width="62" height="44" rx="4" stroke={String(color)} />
              <text
                x={Number(x) + 31}
                y="50"
                textAnchor="middle"
                fill="currentColor"
                stroke="none"
                fontSize="10.5"
              >
                {label}
              </text>
            </g>
          ))}
          <path d="M82 46h20M170 46h20M258 46h20" strokeDasharray="3 5" />
          <path d="M98 42l5 4-5 4M186 42l5 4-5 4M274 42l5 4-5 4" />
          <path d="M24 82h308" strokeDasharray="2 6" />
          <text x="24" y="98" fill="currentColor" stroke="none" fontSize="10.5">
            2 implemented boundaries · bank matching deferred
          </text>
          <rect x="24" y="114" width="92" height="42" rx="4" stroke={green} />
          <text x="70" y="132" textAnchor="middle" fill="currentColor" stroke="none" fontSize="10">
            confirmed
          </text>
          <text x="70" y="147" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9">
            evidence first
          </text>
          <rect x="134" y="114" width="92" height="42" rx="4" stroke={gold} />
          <text x="180" y="132" textAnchor="middle" fill="currentColor" stroke="none" fontSize="10">
            ambiguous
          </text>
          <text x="180" y="147" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9">
            set preserved
          </text>
          <rect x="244" y="114" width="92" height="42" rx="4" stroke={red} />
          <text x="290" y="132" textAnchor="middle" fill="currentColor" stroke="none" fontSize="10">
            unmatched
          </text>
          <text x="290" y="147" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9">
            not proof of loss
          </text>
          <path d="M28 170c24 5 50 5 74 0M138 170c24 5 50 5 74 0M248 170c24 5 50 5 74 0" strokeDasharray="3 6" />
        </g>
      </svg>
    );
  }

  if (id === 'retailflow-pipeline') {
    return (
      <svg viewBox="0 0 360 190" role="img" aria-label="Sketch of a data pipeline from files to warehouse to dashboard">
        <g {...ink} opacity="0.85">
          <rect x="18" y="30" width="72" height="58" rx="4" transform="rotate(-2 54 59)" />
          <path d="M30 46h44M30 58h34M30 70h40" strokeWidth="1.4" />
          <path d="M100 58h34" strokeDasharray="4 6" />
          <path d="M130 54l8 4-8 4" />
          <path d="M158 22v104M188 22v104M158 22h30M158 126h30" stroke={green} />
          <ellipse cx="173" cy="34" rx="15" ry="5" stroke={green} />
          <path d="M214 58h36" strokeDasharray="4 6" />
          <path d="M246 54l8 4-8 4" />
          <path d="M282 126V54M282 126h56M282 100h40M282 76h24M282 54h48" />
          <path d="M286 120V92M300 120V78M314 120V64" stroke={red} strokeWidth="5" />
          <path d="M272 148c18 8 38 8 58 0" strokeDasharray="3 6" />
          <text x="24" y="118" fill="currentColor" stroke="none" fontSize="12">raw files</text>
          <text x="142" y="150" fill="currentColor" stroke="none" fontSize="12">parquet</text>
          <text x="270" y="164" fill="currentColor" stroke="none" fontSize="12">marts</text>
        </g>
      </svg>
    );
  }

  if (id === 'spark-docker') {
    return (
      <svg viewBox="0 0 360 190" role="img" aria-label="Sketch of a Spark cluster with a master and two workers">
        <g {...ink} opacity="0.85">
          <rect x="126" y="18" width="108" height="42" rx="4" stroke={red} />
          <text x="152" y="45" fill="currentColor" stroke="none" fontSize="14">master</text>
          <path d="M152 60v22M208 60v22" strokeDasharray="3 5" />
          <rect x="94" y="82" width="82" height="40" rx="4" stroke={green} />
          <rect x="186" y="82" width="82" height="40" rx="4" stroke={green} />
          <text x="112" y="107" fill="currentColor" stroke="none" fontSize="13">worker</text>
          <text x="204" y="107" fill="currentColor" stroke="none" fontSize="13">worker</text>
          <path d="M136 122v16M228 122v16" strokeDasharray="3 5" />
          <path d="M104 156h128" />
          <circle cx="104" cy="156" r="4" fill={gold} stroke="none" />
          <circle cx="168" cy="156" r="4" fill={gold} stroke="none" />
          <circle cx="232" cy="156" r="4" fill={gold} stroke="none" />
          <path d="M40 42c8 0 12 6 12 12s-5 12-13 12c0 9-8 15-17 15-8 0-14-5-15-13-6 1-10-3-10-8 0-6 5-10 12-9 2-6 8-9 15-9Z" />
          <path d="M292 128c9-6 18-6 27 0M300 142c7-4 13-4 19 0" strokeDasharray="3 5" />
          <text x="24" y="170" fill="currentColor" stroke="none" fontSize="12">81 notebooks · 14 modules</text>
        </g>
      </svg>
    );
  }

  if (id === 'salespulse') {
    return (
      <svg viewBox="0 0 360 190" role="img" aria-label="Sketch of an analytics dashboard with bars and a trend line">
        <g {...ink} opacity="0.85">
          <rect x="22" y="24" width="316" height="138" rx="6" />
          <path d="M22 48h316" />
          <circle cx="38" cy="36" r="4" fill={red} stroke="none" />
          <circle cx="52" cy="36" r="4" fill={gold} stroke="none" />
          <circle cx="66" cy="36" r="4" fill={green} stroke="none" />
          <path d="M50 142V96M84 142V72M118 142V108M152 142V58M186 142V84" strokeWidth="9" stroke={blue} />
          <path d="M220 142V112M254 142V66M288 142V90" strokeWidth="9" stroke={green} />
          <path d="M50 86c30-6 52 12 80-4s52-28 78-16 32 26 54 12" stroke={red} strokeWidth="2.2" />
          <circle cx="152" cy="76" r="3.5" fill={red} stroke="none" />
          <circle cx="254" cy="60" r="3.5" fill={red} stroke="none" />
          <path d="M40 160h180" strokeDasharray="3 6" />
          <text x="228" y="170" fill="currentColor" stroke="none" fontSize="12">KPI dashboard</text>
        </g>
      </svg>
    );
  }

  if (id === 'mergemate') {
    return (
      <svg viewBox="0 0 360 190" role="img" aria-label="Sketch of files being merged with column mapping">
        <g {...ink} opacity="0.85">
          <rect x="24" y="26" width="80" height="52" rx="3" transform="rotate(-3 64 52)" />
          <path d="M36 42h52M36 54h38M36 66h46" strokeWidth="1.3" />
          <rect x="24" y="92" width="80" height="52" rx="3" transform="rotate(2 64 118)" />
          <path d="M36 108h52M36 120h34M36 132h44" strokeWidth="1.3" />
          <path d="M118 62c26 0 22 34 48 34M118 118c26 0 22-22 48-22" strokeDasharray="4 5" />
          <path d="M160 94l8 2-7 5" />
          <rect x="182" y="42" width="112" height="104" rx="4" stroke={green} />
          <path d="M182 68h112M182 94h112M182 120h112" strokeWidth="1.2" />
          <path d="M196 56h34M196 82h50M196 108h28M196 134h42" />
          <path d="M302 94h22" strokeDasharray="3 5" />
          <text x="300" y="80" fill="currentColor" stroke="none" fontSize="12">one</text>
          <text x="296" y="112" fill="currentColor" stroke="none" fontSize="12">table</text>
          <path d="M40 164c18 4 34 4 52 0" strokeDasharray="3 6" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" role="img" aria-label="Sketch of two terminals exchanging chat messages">
      <g {...ink} opacity="0.85">
        <rect x="22" y="28" width="126" height="104" rx="5" />
        <path d="M22 48h126" />
        <circle cx="36" cy="38" r="3.5" fill={red} stroke="none" />
        <circle cx="48" cy="38" r="3.5" fill={gold} stroke="none" />
        <path d="M38 66l12 8-12 8M60 82h30" />
        <rect x="212" y="28" width="126" height="104" rx="5" />
        <path d="M212 48h126" />
        <path d="M228 66l12 8-12 8M250 82h34" />
        <path d="M148 66c22-8 24 22 44 12M192 78l8-1-5 7" strokeDasharray="4 5" />
        <path d="M212 108c-22 10-24-18-44-10M168 98l-8 1 5-7" strokeDasharray="4 5" />
        <text x="26" y="156" fill="currentColor" stroke="none" fontSize="12">client A</text>
        <text x="272" y="156" fill="currentColor" stroke="none" fontSize="12">client B</text>
        <path d="M150 160c20 6 40 6 58 0" strokeDasharray="3 6" />
      </g>
    </svg>
  );
}

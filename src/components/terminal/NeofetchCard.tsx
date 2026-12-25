import React from 'react';

/**
 * The hero window, drawn like a desktop terminal running neofetch.
 * It is a still image of a session; the working console lives on /console.
 */

const info: Array<[string, string]> = [
  ['OS', 'Fedora KDE (Niri · Noctalia)'],
  ['Host', 'elhussieny.site'],
  ['Work', 'Data engineer, pipelines'],
  ['Builds', 'Airflow · Spark · dbt'],
  ['Langs', 'Python, SQL, PySpark'],
  ['Rank', 'Junior · open to work'],
];

const art = [
  '    ○ ○ ○ ○ ○ ○ ○',
  '  ┌────────────────┐',
  '  │ ┌────────────┐ │',
  '  │ │            │ │',
  '  │ │   ╔════╗   │ │',
  '  │ │   ║ ES ║   │ │',
  '  │ │   ╚════╝   │ │',
  '  │ │            │ │',
  '  │ └────────────┘ │',
  '  └────────────────┘',
];

export function NeofetchCard() {
  return (
    <div className="nf-window">
      <div className="nf-bar">
        <span className="nf-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="nf-title">Elhussieny&apos;s terminal</span>
      </div>

      <div className="nf-body">
        <p className="nf-line">
          <span className="nf-user">guest@elhussieny</span>
          <span className="nf-colon">:</span>
          <span className="nf-path">~</span>
          <span className="nf-dollar">$</span> neofetch
        </p>

        <div className="nf-grid">
          <pre className="nf-art" aria-hidden="true">
            {art.join('\n')}
          </pre>

          <div className="nf-info">
            <p className="nf-head">
              <span className="nf-user">guest@elhussieny</span>
            </p>
            {info.map(([key, value]) => (
              <p className="nf-row" key={key}>
                <span className="nf-key">{key}</span>
                <span className="nf-sep">:</span> {value}
              </p>
            ))}
            <span className="nf-swatch" aria-hidden="true" />
          </div>
        </div>

        <p className="nf-line nf-line--last">
          <span className="nf-user">guest@elhussieny</span>
          <span className="nf-colon">:</span>
          <span className="nf-path">~</span>
          <span className="nf-dollar">$</span> whoami
          <span className="nf-caret" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}

import React from 'react';

type MermaidApi = typeof import('mermaid').default;

let mermaidPromise: Promise<MermaidApi> | null = null;
let renderQueue: Promise<unknown> = Promise.resolve();

function loadMermaid(): Promise<MermaidApi> {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((module) => {
      const mermaid = module.default;
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: 'base',
        fontFamily: '"DM Sans", system-ui, -apple-system, sans-serif',
        themeVariables: {
          background: '#fffdf8',
          primaryColor: '#fffdf8',
          primaryTextColor: '#15161f',
          primaryBorderColor: '#c8c1b2',
          secondaryColor: '#eef1ff',
          secondaryTextColor: '#15161f',
          secondaryBorderColor: '#c8d0f5',
          tertiaryColor: '#f7f4ec',
          tertiaryTextColor: '#15161f',
          tertiaryBorderColor: '#e3ded2',
          lineColor: '#6b6b77',
          textColor: '#15161f',
          clusterBkg: '#f7f4ec',
          clusterBorder: '#e3ded2',
          edgeLabelBackground: '#fffdf8',
          nodeBorder: '#c8c1b2',
          mainBkg: '#fffdf8',
          fontSize: '13px',
        },
        flowchart: {
          curve: 'basis',
          padding: 14,
          nodeSpacing: 28,
          rankSpacing: 34,
          useMaxWidth: true,
          htmlLabels: true,
        },
      });
      return mermaid;
    });
  }
  return mermaidPromise;
}

function renderChart(mermaid: MermaidApi, id: string, chart: string): Promise<string> {
  const task = renderQueue.then(async () => {
    const { svg } = await mermaid.render(id, chart);
    return svg;
  });
  renderQueue = task.catch(() => undefined);
  return task;
}

export function MermaidDiagram({
  chart,
  ariaLabel,
  caption,
}: {
  chart: string;
  ariaLabel: string;
  caption?: React.ReactNode;
}) {
  const [svg, setSvg] = React.useState('');
  const [error, setError] = React.useState('');
  const [visible, setVisible] = React.useState(false);
  const hostRef = React.useRef<HTMLDivElement>(null);
  const reactId = React.useId();
  const renderId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    (async () => {
      try {
        const mermaid = await loadMermaid();
        const markup = await renderChart(mermaid, renderId, chart);
        if (!cancelled) setSvg(markup);
      } catch (cause) {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : 'Unable to render diagram.');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, renderId, visible]);

  return (
    <div className="blog-mermaid" ref={hostRef}>
      {svg ? (
        <div
          className="blog-mermaid-svg"
          role="img"
          aria-label={ariaLabel}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : error ? (
        <div className="blog-mermaid-fallback">
          <p>The Mermaid renderer could not load. The diagram source is preserved below.</p>
          <pre tabIndex={0}>{chart}</pre>
        </div>
      ) : (
        <div className="blog-mermaid-loading" aria-live="polite">
          <span />
          Rendering diagram
        </div>
      )}
      {caption && <p className="blog-mermaid-caption">{caption}</p>}
    </div>
  );
}

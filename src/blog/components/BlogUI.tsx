import React from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  FlaskConical,
  Info,
  Lightbulb,
  Quote,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { Reference, SourceType } from '../types';

/* -------------------------------------------------------------------------- */
/* Citations                                                                  */
/* -------------------------------------------------------------------------- */

interface CitationContextValue {
  numberOf: (id: string) => number;
  total: number;
}

const CitationContext = React.createContext<CitationContextValue>({
  numberOf: () => 0,
  total: 0,
});

export function CitationProvider({
  references,
  children,
}: {
  references: Reference[];
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => {
    const numbers = new Map(references.map((reference, index) => [reference.id, index + 1]));
    return {
      numberOf: (id: string) => numbers.get(id) ?? 0,
      total: references.length,
    };
  }, [references]);

  return <CitationContext.Provider value={value}>{children}</CitationContext.Provider>;
}

export function Cite({ id, ids }: { id?: string; ids?: string[] }) {
  const { numberOf } = React.useContext(CitationContext);
  const keys = ids ?? (id ? [id] : []);
  const resolved = keys
    .map((key) => ({ key, number: numberOf(key) }))
    .filter((item) => item.number > 0);

  if (resolved.length === 0) return null;

  return (
    <sup className="blog-cite">
      {resolved.map((item, index) => (
        <React.Fragment key={item.key}>
          {index > 0 && <span aria-hidden="true">,</span>}
          <a href={`#ref-${item.key}`} aria-label={`See reference ${item.number}`}>
            {item.number}
          </a>
        </React.Fragment>
      ))}
    </sup>
  );
}

export function SourceTag({ type, label }: { type: SourceType; label?: string }) {
  const text =
    label ??
    {
      verified: 'Primary source',
      company: 'Company-reported',
      research: 'Research',
      analysis: 'Analysis',
      prediction: 'Prediction',
    }[type];

  return (
    <span className={`blog-source-tag blog-source-tag-${type}`}>
      <span aria-hidden="true" />
      {text}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Structure                                                                  */
/* -------------------------------------------------------------------------- */

export function H2({
  id,
  children,
  kicker,
}: {
  id: string;
  children: React.ReactNode;
  kicker?: string;
}) {
  return (
    <h2 id={id} data-toc="true" className="blog-h2">
      {kicker && <span className="blog-kicker">{kicker}</span>}
      <span>{children}</span>
    </h2>
  );
}

export function H3({
  id,
  children,
  toc = false,
}: {
  id: string;
  children: React.ReactNode;
  toc?: boolean;
}) {
  return (
    <h3 id={id} data-toc={toc ? 'true' : undefined} data-toc-level={toc ? '3' : undefined} className="blog-h3">
      {children}
    </h3>
  );
}

export function H4({ children }: { children: React.ReactNode }) {
  return <h4 className="blog-h4">{children}</h4>;
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className="blog-lead">{children}</p>;
}

export function ArticleDivider() {
  return (
    <div className="blog-article-divider" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Callouts                                                                   */
/* -------------------------------------------------------------------------- */

type CalloutVariant = 'note' | 'verified' | 'company' | 'research' | 'analysis' | 'prediction' | 'warning' | 'key';

const calloutMeta: Record<
  CalloutVariant,
  { label: string; Icon: React.ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean }> }
> = {
  note: { label: 'Note', Icon: Info },
  verified: { label: 'Verified', Icon: CheckCircle2 },
  company: { label: 'Company-reported', Icon: Building2 },
  research: { label: 'Independent research', Icon: FlaskConical },
  analysis: { label: 'Analysis', Icon: Lightbulb },
  prediction: { label: 'Prediction', Icon: TrendingUp },
  warning: { label: 'Caveat', Icon: AlertTriangle },
  key: { label: 'Key takeaway', Icon: Sparkles },
};

export function Callout({
  variant = 'note',
  title,
  children,
  label,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
  label?: string;
}) {
  const { label: defaultLabel, Icon } = calloutMeta[variant];
  return (
    <aside className={`blog-callout blog-callout-${variant}`}>
      <div className="blog-callout-head">
        <Icon size={16} aria-hidden={true} />
        <span>{label ?? defaultLabel}</span>
      </div>
      {title && <p className="blog-callout-title">{title}</p>}
      <div className="blog-callout-body">{children}</div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/* Figures, tables, code                                                      */
/* -------------------------------------------------------------------------- */

export function Figure({
  id,
  number,
  title,
  caption,
  source,
  children,
  wide = false,
}: {
  id?: string;
  number: string;
  title: string;
  caption: React.ReactNode;
  source?: React.ReactNode;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <figure id={id} className={`blog-figure ${wide ? 'blog-figure-wide' : ''}`}>
      <div className="blog-figure-head">
        <span className="blog-figure-number">{number}</span>
        <span className="blog-figure-title">{title}</span>
      </div>
      <div className="blog-figure-canvas">{children}</div>
      <figcaption>
        <span>{caption}</span>
        {source && <span className="blog-figure-source">{source}</span>}
      </figcaption>
    </figure>
  );
}

export function DataTable({
  columns,
  rows,
  caption,
  note,
  compact = false,
}: {
  columns: React.ReactNode[];
  rows: React.ReactNode[][];
  caption?: React.ReactNode;
  note?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="blog-table-block">
      <div
        className={`blog-table-wrap ${compact ? 'blog-table-compact' : ''}`}
        role="region"
        aria-label={typeof caption === 'string' ? caption : 'Data table'}
        tabIndex={0}
      >
        <table>
          {caption && <caption>{caption}</caption>}
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th key={index} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="blog-table-note">{note}</p>}
    </div>
  );
}

const KEYWORDS: Record<string, Set<string>> = {
  ts: new Set([
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'type', 'interface',
    'import', 'from', 'export', 'default', 'async', 'await', 'new', 'class', 'extends', 'implements',
    'true', 'false', 'null', 'undefined', 'string', 'number', 'boolean', 'void', 'try', 'catch',
    'throw', 'in', 'of', 'as', 'satisfies', 'readonly', 'public', 'private', 'protected', 'enum',
  ]),
  python: new Set([
    'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif',
    'else', 'except', 'False', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is',
    'lambda', 'None', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'True', 'try', 'while',
    'with', 'yield',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'ORDER', 'HAVING', 'JOIN', 'LEFT', 'RIGHT', 'FULL',
    'INNER', 'OUTER', 'ON', 'AS', 'AND', 'OR', 'NOT', 'NULL', 'CREATE', 'REPLACE', 'TEMP', 'VIEW',
    'USING', 'INSERT', 'OVERWRITE', 'INTO', 'WITH', 'PARTITION', 'LIMIT', 'CASE', 'WHEN', 'THEN',
    'ELSE', 'END', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'CAST', 'DATE', 'TIMESTAMP', 'DESC', 'ASC',
  ]),
  bash: new Set([
    'docker', 'compose', 'make', 'git', 'cd', 'cp', 'find', 'curl', 'grep', 'ls', 'cat', 'export',
    'sudo', 'python', 'python3', 'pip', 'npm', 'pnpm', 'node', 'spark-submit', 'jupyter', 'echo',
  ]),
  json: new Set(['true', 'false', 'null']),
  yaml: new Set(['true', 'false', 'null']),
};

type Token = { text: string; type: string };

function tokenize(code: string, language: string): Token[] {
  const keywords = KEYWORDS[language] ?? new Set<string>();
  const comment = language === 'sql' ? '--' : language === 'json' ? null : '#';
  const pattern = new RegExp(
    [
      '("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\')',
      '("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')',
      comment ? `(${comment === '#' ? '#' : '--'}[^\\n]*)` : '($^)',
      '(\\b\\d+(?:\\.\\d+)?\\b)',
      '(\\b[A-Za-z_]\\w*(?:-[A-Za-z_]\\w*)*\\b)',
    ].join('|'),
    'g',
  );

  const tokens: Token[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    if (match.index > last) tokens.push({ text: code.slice(last, match.index), type: 'plain' });
    const text = match[0];
    let type = 'plain';
    if (match[1] || match[2]) type = 'string';
    else if (match[3]) type = 'comment';
    else if (match[4]) type = 'number';
    else if (match[5]) {
      if (keywords.has(text)) type = 'keyword';
      else if (code[match.index + text.length] === '(') type = 'function';
      else type = 'plain';
    }
    tokens.push({ text, type });
    last = match.index + text.length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last), type: 'plain' });
  return tokens;
}

export function CodeBlock({
  code,
  language = 'bash',
  filename,
  caption,
}: {
  code: string;
  language?: 'ts' | 'tsx' | 'python' | 'sql' | 'bash' | 'json' | 'yaml' | 'text';
  filename?: string;
  caption?: React.ReactNode;
}) {
  const [copied, setCopied] = React.useState<'idle' | 'copied' | 'error'>('idle');
  const cleaned = code.replace(/^\n+|\n+$/g, '');
  const tokens = React.useMemo(
    () => tokenize(cleaned, language === 'tsx' ? 'ts' : language),
    [cleaned, language],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cleaned);
      setCopied('copied');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = cleaned;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied('copied');
      } catch {
        setCopied('error');
      }
      document.body.removeChild(textarea);
    }
    window.setTimeout(() => setCopied('idle'), 1800);
  };

  return (
    <figure className="blog-code">
      <div className="blog-code-bar">
        <span className="blog-code-lang">
          {filename ?? language}
        </span>
        <button type="button" onClick={copy} aria-label="Copy code">
          {copied === 'copied' ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied === 'copied' ? 'Copied' : copied === 'error' ? 'Failed' : 'Copy'}</span>
        </button>
      </div>
      <pre tabIndex={0}>
        <code>
          {tokens.map((token, index) =>
            token.type === 'plain' ? (
              <React.Fragment key={index}>{token.text}</React.Fragment>
            ) : (
              <span key={index} className={`btok-${token.type}`}>
                {token.text}
              </span>
            ),
          )}
        </code>
      </pre>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Editorial accents                                                          */
/* -------------------------------------------------------------------------- */

export function KeyTakeaways({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="blog-takeaways">
      <p className="blog-takeaways-title">Key takeaways</p>
      <ol>
        {items.map((item, index) => (
          <li key={index}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>{item}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function StatGrid({
  stats,
}: {
  stats: { value: string; label: string; detail?: string; source?: string }[];
}) {
  return (
    <div className="blog-stat-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="blog-stat">
          <p className="blog-stat-value">{stat.value}</p>
          <p className="blog-stat-label">{stat.label}</p>
          {stat.detail && <p className="blog-stat-detail">{stat.detail}</p>}
          {stat.source && <p className="blog-stat-source">{stat.source}</p>}
        </div>
      ))}
    </div>
  );
}

export function PullQuote({
  children,
  attribution,
  source,
}: {
  children: React.ReactNode;
  attribution?: string;
  source?: string;
}) {
  return (
    <blockquote className="blog-pullquote">
      <Quote size={22} aria-hidden="true" />
      <p>{children}</p>
      {(attribution || source) && (
        <footer>
          {attribution && <strong>{attribution}</strong>}
          {source && <span>{source}</span>}
        </footer>
      )}
    </blockquote>
  );
}

export function DefinitionGrid({
  items,
}: {
  items: { term: string; definition: React.ReactNode; tone?: string }[];
}) {
  return (
    <div className="blog-definition-grid">
      {items.map((item) => (
        <div key={item.term} className="blog-definition" style={item.tone ? { borderTopColor: item.tone } : undefined}>
          <p className="blog-definition-term">{item.term}</p>
          <div className="blog-definition-body">{item.definition}</div>
        </div>
      ))}
    </div>
  );
}

export function TagList({ tags, limit }: { tags: string[]; limit?: number }) {
  const shown = limit ? tags.slice(0, limit) : tags;
  return (
    <ul className="blog-tag-list" aria-label="Article tags">
      {shown.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

/* -------------------------------------------------------------------------- */
/* References                                                                 */
/* -------------------------------------------------------------------------- */

export function References({ references }: { references: Reference[] }) {
  const { numberOf } = React.useContext(CitationContext);
  return (
    <section className="blog-references" aria-labelledby="references-heading">
      <div className="blog-references-head">
        <div>
          <p className="blog-kicker">Sources &amp; evidence</p>
          <h2 id="references-heading">References</h2>
        </div>
        <p>
          Every external claim above links to one of these sources. Source labels distinguish
          primary documentation, company-reported results, independent research, and my own
          analysis.
        </p>
      </div>
      <ol>
        {references.map((reference) => (
          <li key={reference.id} id={`ref-${reference.id}`}>
            <span className="blog-ref-number">{numberOf(reference.id)}</span>
            <div className="blog-ref-body">
              <p className="blog-ref-title">
                {reference.title}
                {reference.date && <span className="blog-ref-date"> · {reference.date}</span>}
              </p>
              <p className="blog-ref-meta">
                {reference.publisher}.{' '}
                <a href={reference.url} target="_blank" rel="noopener noreferrer">
                  {reference.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
              </p>
              {reference.note && <p className="blog-ref-note">{reference.note}</p>}
              <SourceTag type={reference.type} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

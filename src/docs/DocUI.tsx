import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  FlaskConical,
  Info,
  Lightbulb,
  Terminal,
} from 'lucide-react';
import { Link } from '@/lib/router';

export function DocPageHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow?: string;
  title: string;
  description: React.ReactNode;
  meta?: React.ReactNode;
}) {
  return (
    <header className="doc-page-header">
      {eyebrow && <p className="doc-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="doc-page-description">{description}</p>
      {meta && <div className="doc-page-meta">{meta}</div>}
    </header>
  );
}

export function DocSection({
  id,
  title,
  children,
  kicker,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  kicker?: string;
}) {
  return (
    <section id={id} className="doc-section">
      {kicker && <p className="doc-section-kicker">{kicker}</p>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function SubHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="doc-subheading">
      {children}
    </h3>
  );
}

export function Callout({
  variant = 'note',
  title,
  children,
}: {
  variant?: 'note' | 'warning' | 'tip' | 'experiment';
  title?: string;
  children: React.ReactNode;
}) {
  const Icon = {
    note: Info,
    warning: AlertTriangle,
    tip: Lightbulb,
    experiment: FlaskConical,
  }[variant];
  return (
    <aside className={`doc-callout doc-callout-${variant}`}>
      <Icon size={18} aria-hidden="true" className="doc-callout-icon" />
      <div>
        {title && <p className="doc-callout-title">{title}</p>}
        <div className="doc-callout-body">{children}</div>
      </div>
    </aside>
  );
}

const PYTHON_KEYWORDS = new Set([
  'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del',
  'elif', 'else', 'except', 'False', 'finally', 'for', 'from', 'global', 'if', 'import',
  'in', 'is', 'lambda', 'None', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return',
  'True', 'try', 'while', 'with', 'yield',
]);

const SQL_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'ORDER', 'HAVING', 'JOIN', 'LEFT', 'RIGHT',
  'FULL', 'INNER', 'OUTER', 'ON', 'AS', 'AND', 'OR', 'NOT', 'NULL', 'CREATE', 'REPLACE',
  'TEMP', 'VIEW', 'USING', 'OPTIONS', 'INSERT', 'OVERWRITE', 'INTO', 'WITH', 'PARTITION',
  'DISTRIBUTE', 'SORT', 'LIMIT', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'COUNT', 'SUM',
  'AVG', 'MIN', 'MAX', 'ROUND', 'CAST', 'DATE', 'TIMESTAMP', 'INTERVAL', 'DESC', 'ASC',
]);

const BASH_KEYWORDS = new Set([
  'docker', 'compose', 'make', 'git', 'cd', 'cp', 'find', 'curl', 'grep', 'ls', 'cat',
  'export', 'sudo', 'systemctl', 'python3', 'pip', 'spark-submit', 'jupyter', 'echo',
]);

type Token = { text: string; type: string };

function tokenize(code: string, language: string): Token[] {
  const keywords = language === 'sql' ? SQL_KEYWORDS : language === 'bash' ? BASH_KEYWORDS : PYTHON_KEYWORDS;
  const commentStart = language === 'sql' ? '--' : '#';
  const pattern = new RegExp(
    [
      '("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\')',
      '("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')',
      `(${commentStart === '#' ? '#' : '--'}[^\\n]*)`,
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
      else if (language === 'bash' && text.startsWith('-')) type = 'flag';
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
  compact = false,
}: {
  code: string;
  language?: 'bash' | 'python' | 'sql' | 'yaml' | 'text';
  filename?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = React.useState<'idle' | 'copied' | 'error'>('idle');
  const cleaned = code.replace(/^\n+|\n+$/g, '');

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

  const tokens = React.useMemo(() => tokenize(cleaned, language), [cleaned, language]);

  return (
    <figure className={`doc-code ${compact ? 'doc-code-compact' : ''}`}>
      <div className="doc-code-bar">
        <span className="doc-code-lang">
          <Terminal size={13} aria-hidden="true" />
          {filename ?? language}
        </span>
        <button type="button" className="doc-copy" onClick={copy} aria-label="Copy code">
          {copied === 'copied' ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied === 'copied' ? 'Copied' : copied === 'error' ? 'Failed' : 'Copy'}</span>
        </button>
      </div>
      <pre className="doc-code-pre" tabIndex={0}>
        <code>
          {tokens.map((token, index) =>
            token.type === 'plain' ? (
              <React.Fragment key={index}>{token.text}</React.Fragment>
            ) : (
              <span key={index} className={`tok-${token.type}`}>
                {token.text}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}

export function DocTable({
  columns,
  rows,
  caption,
  compact = false,
}: {
  columns: React.ReactNode[];
  rows: React.ReactNode[][];
  caption?: string;
  compact?: boolean;
}) {
  return (
    <div className={`doc-table-wrap ${compact ? 'doc-table-compact' : ''}`}>
      <table>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column}</th>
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
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'blue' | 'green' | 'amber' | 'purple' | 'red';
}) {
  return <span className={`doc-badge doc-badge-${tone}`}>{children}</span>;
}

export function StatGrid({
  stats,
}: {
  stats: { value: string; label: string; detail?: string }[];
}) {
  return (
    <div className="doc-stat-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="doc-stat">
          <p className="doc-stat-value">{stat.value}</p>
          <p className="doc-stat-label">{stat.label}</p>
          {stat.detail && <p className="doc-stat-detail">{stat.detail}</p>}
        </div>
      ))}
    </div>
  );
}

export function CardGrid({
  children,
  columns = 3,
}: {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
}) {
  return <div className={`doc-card-grid doc-card-grid-${columns}`}>{children}</div>;
}

export function DocCard({
  title,
  description,
  href,
  icon,
  linkLabel = 'Open',
  external = false,
  badge,
}: {
  title: string;
  description: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
  linkLabel?: string;
  external?: boolean;
  badge?: React.ReactNode;
}) {
  return (
    <div className="doc-card">
      <div className="doc-card-top">
        {icon && <span className="doc-card-icon">{icon}</span>}
        {badge}
      </div>
      <h3 className="doc-card-title">{title}</h3>
      <p className="doc-card-description">{description}</p>
      {external ? (
        <a className="doc-card-link" href={href} target="_blank" rel="noopener noreferrer">
          {linkLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      ) : (
        <Link className="doc-card-link" href={href}>
          {linkLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function Steps({ items }: { items: { title: string; body: React.ReactNode }[] }) {
  return (
    <ol className="doc-steps">
      {items.map((item, index) => (
        <li key={item.title}>
          <span className="doc-step-number">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <p className="doc-step-title">{item.title}</p>
            <div className="doc-step-body">{item.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:\/\//i.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return <Link href={href}>{children}</Link>;
}

import React from 'react';
import { CornerDownLeft, Terminal, Trash2 } from 'lucide-react';
import { navigate } from '@/lib/router';
import { siteConfig } from '@/data/portfolio';
import { defaultNotes, defaultTodos, todoDue } from '@/data/notes';
import { toolkitLayers } from '@/data/toolkit';
import { useTheme } from '@/lib/theme';

type LineKind = 'in' | 'out' | 'dim' | 'ok' | 'warn' | 'accent';

interface Line {
  kind: LineKind;
  text: string;
}

const prompt = 'guest@elhussieny';

const pageRoutes: Record<string, string> = {
  home: '/',
  projects: '/projects',
  about: '/about',
  resume: '/resume',
  guestbook: '/guestbook',
  notes: '/notes',
  blog: '/blog',
  console: '/console',
  spark: '/spark',
  mizan: '/projects/mizan',
};

const projectIds: Record<string, string> = {
  mizan: 'mizan',
  retailflow: 'retailflow-pipeline',
  salespulse: 'salespulse',
  spark: 'spark-docker',
  mergemate: 'mergemate',
  termchat: 'termchat',
};

const pipelines: Record<string, { label: string; steps: string[]; closing: string }> = {
  retailflow: {
    label: 'RetailFlow · ELT lakehouse',
    steps: [
      'extract   · 3 sources read (2 CSV, 1 JSON, 1 Parquet)',
      'validate  · schema drift check — 0 breaking changes',
      'load      · idempotent write to the parquet lake',
      'transform · dbt run — 14 models, 22 tests passed',
      'gate      · null rate 0.2% is under the 2% threshold',
      'serve     · 3 gold marts refreshed',
    ],
    closing: 'Run finished in 2.4s · 0 rows rejected · 3 marts updated',
  },
  spark: {
    label: 'Spark-Docker · standalone cluster',
    steps: [
      'cluster   · master + 2 workers online',
      'read      · 81 notebooks mounted in JupyterLab',
      'plan      · Catalyst builds a 6-stage DAG',
      'shuffle   · 24 partitions, 1.2 MB per task',
      'run       · job finished with no spills',
    ],
    closing: 'Run finished in 3.1s · 0 failed tasks · history server updated',
  },
  sales: {
    label: 'SalesPulse · analytics run',
    steps: [
      'generate  · seeded synthetic orders (seed 42)',
      'ingest    · SQLite integrity checks passed',
      'query     · 8 analytical KPIs calculated',
      'render    · dashboard figures refreshed',
    ],
    closing: 'Run finished in 1.2s · same seed, same numbers',
  },
};

const aboutText = [
  `I'm ${siteConfig.name}, a junior data engineer. I build pipelines with schema checks,`,
  'idempotent loads and quality gates, and I study the systems that make them trustworthy.',
  '',
  `Based in ${siteConfig.location} · BIS at Menoufia University (2024–2028)`,
  'Open to junior roles and internships.',
];

const helpText = [
  ['help', 'this list'],
  ['whoami', 'short profile'],
  ['ls', 'files on the board'],
  ['cat <file>', 'read about, skills, resume or contact'],
  ['projects', 'list every project'],
  ['open <name>', 'go to projects, about, resume, guestbook, notes, blog, console'],
  ['todo', 'the three items on the desk'],
  ['open project <id>', 'jump to a project card'],
  ['pipeline run [retailflow|spark|sales]', 'simulate a data run'],
  ['query <sql>', 'run a tiny simulated warehouse query'],
  ['theme light|dark', 'switch the board'],
  ['date · echo · clear · sudo', 'the usual'],
];

const infoText = [
  `name      ${siteConfig.name}`,
  `role      ${siteConfig.title}`,
  `place     ${siteConfig.location}`,
  `email     ${siteConfig.email}`,
  `study     ${siteConfig.education.degree} · ${siteConfig.education.period}`,
  `github    ${siteConfig.social.github}`,
  `linkedin  ${siteConfig.social.linkedin}`,
];

function clock(): string {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

/** The lines that `whoami` prints. The board runs it once on its own when it opens. */
function whoamiLines(): Line[] {
  return [
    ...infoText.map((text) => ({ kind: 'out' as const, text })),
    { kind: 'dim', text: 'Open /about for the long version.' },
  ];
}

function lineClass(kind: LineKind): string {
  return `term-line term-line--${kind}`;
}

export function DataConsole({ variant = 'hero' }: { variant?: 'hero' | 'page' }) {
  const [lines, setLines] = React.useState<Line[]>(() => [
    { kind: 'dim', text: 'Elhussieny OS · data console v2026' },
    { kind: 'out', text: 'A small simulator of the pipelines behind this site.' },
    { kind: 'dim', text: 'Type "help" for commands. Try "pipeline run".' },
  ]);
  const [value, setValue] = React.useState('');
  const [history, setHistory] = React.useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = React.useState(-1);
  const [busy, setBusy] = React.useState(false);
  const [session, setSession] = React.useState({ commands: 0, last: '—', at: clock() });
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { resolved: theme, setMode } = useTheme();

  const push = React.useCallback((next: Line | Line[]) => {
    setLines((current) => [...current, ...(Array.isArray(next) ? next : [next])].slice(-160));
  }, []);

  React.useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines, busy]);

  const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

  // The status strip carries the profile and this session. It only moves when a
  // command runs, so the numbers always match what the log shows.
  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setSession((current) => ({ ...current, at: clock() }));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // Show the profile as soon as the console opens, as if `whoami` ran on login.
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      push({ kind: 'in', text: `${prompt}:~$ whoami` });
      push(whoamiLines());
    }, 500);
    return () => window.clearTimeout(timer);
  }, [push]);

  const simulate = async (name: string) => {
    const pipeline = pipelines[name] ?? pipelines.retailflow;
    const key = pipelines[name] ? name : 'retailflow';
    setBusy(true);
    push({ kind: 'accent', text: `▶ ${pipeline.label}` });
    for (const step of pipeline.steps) {
      await sleep(420);
      push({ kind: 'ok', text: `  ✓ ${step}` });
    }
    await sleep(320);
    push([
      { kind: 'out', text: `  ${pipeline.closing}` },
      {
        kind: 'dim',
        text:
          key === 'retailflow'
            ? `  Details: open project ${projectIds.retailflow}`
            : '  This is a local simulation. Nothing left this browser.',
      },
    ]);
    setBusy(false);
  };

  const runQuery = (sql: string) => {
    const q = sql.toLowerCase();
    if (!q.includes('select')) {
      push({ kind: 'warn', text: 'Only a SELECT makes sense on this board.' });
      return;
    }
    push([
      { kind: 'dim', text: 'querying warehouse · duckdb · retailflow.duckdb' },
      { kind: 'out', text: ' month      orders   revenue    null_rate' },
      { kind: 'out', text: ' ---------  -------  ---------  ---------' },
      { kind: 'out', text: ' 2026-08      1,204   $184,220      0.18%' },
      { kind: 'out', text: ' 2026-09      1,338   $201,904      0.21%' },
      { kind: 'out', text: ' 2026-10      1,291   $197,455      0.19%' },
      { kind: 'dim', text: '3 rows · 0.04s · quality gate passed' },
    ]);
  };

  const runCommand = async (raw: string) => {
    const command = raw.trim();
    if (!command) return;
    push({ kind: 'in', text: `${prompt}:~$ ${command}` });
    setSession((current) => ({ commands: current.commands + 1, last: command, at: clock() }));
    setHistory((current) => [command, ...current].slice(0, 40));
    setHistoryIndex(-1);

    const [name, ...rest] = command.split(/\s+/);
    const arg = rest.join(' ').toLowerCase();

    switch (name.toLowerCase()) {
      case 'help':
        push([
          { kind: 'out', text: 'Commands on this board:' },
          ...helpText.map(([cmd, help]) => ({
            kind: 'dim' as const,
            text: `  ${cmd.padEnd(32, ' ')} ${help}`,
          })),
        ]);
        break;
      case 'whoami':
      case 'about':
      case 'info':
        push(whoamiLines());
        break;
      case 'todo':
      case 'todos':
        push([
          { kind: 'out', text: `On the desk · ${defaultTodos.filter((item) => item.done).length}/${defaultTodos.length} done` },
          ...defaultTodos.map((item) => ({
            kind: (item.done ? 'dim' : 'out') as LineKind,
            text: `  ${item.done ? '[x]' : '[ ]'} ${item.title} · target ${todoDue(item.due)}`,
          })),
          { kind: 'dim', text: '  Read the detail on /notes.' },
        ]);
        break;
      case 'ls':
        push([
          { kind: 'out', text: 'about.md   skills.txt   resume.pdf   projects/   notes/' },
          { kind: 'out', text: 'guestbook/ blog/        spark/       console/' },
          { kind: 'dim', text: 'notes/ holds the working notes and the three to-dos.' },
        ]);
        break;
      case 'cat':
        if (arg.startsWith('about')) push(aboutText.map((text) => ({ kind: 'out' as const, text })));
        else if (arg.startsWith('skill'))
          push(
            toolkitLayers.map((layer) => ({
              kind: 'out' as const,
              text: `  ${layer.title} — ${layer.short}`,
            })),
          );
        else if (arg.startsWith('resume'))
          push([
            { kind: 'out', text: 'Education  · BIS, Menoufia University · 2024–2028' },
            { kind: 'out', text: 'Focus      · pipelines, storage engines, distributed compute' },
            { kind: 'dim', text: 'Open /resume for the full sheet.' },
          ]);
        else if (arg.startsWith('note'))
          push([
            { kind: 'out', text: `${defaultNotes.length} notes on /notes` },
            ...defaultNotes.slice(0, 3).map((note) => ({ kind: 'dim' as const, text: `  · ${note.title}` })),
          ]);
        else if (arg.startsWith('contact'))
          push([
            { kind: 'out', text: `email     ${siteConfig.email}` },
            { kind: 'out', text: `github    ${siteConfig.social.github}` },
            { kind: 'out', text: `linkedin  ${siteConfig.social.linkedin}` },
          ]);
        else push({ kind: 'warn', text: 'cat: try about.md, skills.txt, resume.pdf or contact.md' });
        break;
      case 'projects':
        push([
          { kind: 'out', text: `${Object.keys(projectIds).length} projects · open project <id> to jump` },
          ...Object.entries(projectIds).map(([short, id], index) => ({
            kind: 'dim' as const,
            text: `  ${String(index + 1).padStart(2, '0')}  ${short.padEnd(12)} ${id}`,
          })),
        ]);
        break;
      case 'open': {
        if (arg.startsWith('project')) {
          const short = arg.replace('project', '').trim();
          const id = projectIds[short];
          if (id) {
            navigate(id === 'mizan' ? '/projects/mizan' : `/projects/${id}`);
            push({ kind: 'ok', text: `Opening ${id} project page…` });
          } else {
            push({ kind: 'warn', text: 'open project: mizan, retailflow, spark, salespulse, mergemate or termchat' });
          }
          break;
        }
        const route = pageRoutes[arg];
        if (route) {
          navigate(route);
          push({ kind: 'ok', text: `Opening ${route}…` });
        } else {
          push({ kind: 'warn', text: 'open: projects, about, resume, guestbook, notes, blog, console, spark' });
        }
        break;
      }
      case 'pipeline': {
        const action = rest[0]?.toLowerCase() ?? 'run';
        if (action !== 'run') {
          push({ kind: 'dim', text: 'pipeline run [retailflow|spark|sales]' });
          break;
        }
        await simulate(rest[1]?.toLowerCase() ?? 'retailflow');
        break;
      }
      case 'query':
        runQuery(rest.join(' '));
        break;
      case 'theme':
        if (arg === 'dark' || arg === 'light') {
          setMode(arg);
          push({ kind: 'ok', text: `Theme set to ${arg}.` });
        } else {
          push({ kind: 'dim', text: `Current theme: ${theme}. Try theme dark.` });
        }
        break;
      case 'date':
        push({ kind: 'out', text: new Date().toString() });
        break;
      case 'echo':
        push({ kind: 'out', text: rest.join(' ') });
        break;
      case 'guestbook':
        navigate('/guestbook');
        push({ kind: 'ok', text: 'Opening the guestbook…' });
        break;
      case 'resume':
        navigate('/resume');
        break;
      case 'blog':
        navigate('/blog');
        break;
      case 'notes':
        navigate('/notes');
        push({ kind: 'ok', text: 'Opening the notes page…' });
        break;
      case 'clear':
        setLines([]);
        break;
      case 'sudo':
        push({ kind: 'warn', text: 'sudo: this board already has enough power.' });
        break;
      case 'exit':
      case 'quit':
        push({ kind: 'dim', text: 'There is no exit. Only the guestbook link below.' });
        break;
      default:
        push({
          kind: 'warn',
          text: `command not found: ${name}. Type "help" for the list.`,
        });
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    const command = value;
    setValue('');
    void runCommand(command);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setValue(history[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setValue('');
        return;
      }
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(history[next]);
    }
  };

  return (
    <div className={`console console--${variant}`}>
      <div className="console-body" ref={scrollRef} role="log" aria-live="polite" aria-label="Terminal output">
        {lines.map((line, index) => (
          <p className={lineClass(line.kind)} key={`${index}-${line.text}`}>
            {line.text}
          </p>
        ))}
        {busy && <p className="term-line term-line--accent console-busy">running…</p>}
      </div>

      <div className="console-status">
        <span className="cs-who">
          {siteConfig.name} <i>·</i> {siteConfig.title}
        </span>
        <span className="cs-dim">{siteConfig.location}</span>
        <span className="cs-dim">
          {session.commands} {session.commands === 1 ? 'command' : 'commands'}
        </span>
        <span className="cs-last">last: {session.last}</span>
        <span className="cs-dim">{theme}</span>
        <span className="cs-clock">{session.at}</span>
      </div>

      <form className="console-input" onSubmit={submit}>
        <label className="console-prompt" htmlFor={`console-${variant}`}>
          <Terminal size={12} aria-hidden="true" />
          <span>{prompt}:~$</span>
        </label>
        <input
          id={`console-${variant}`}
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={busy ? 'pipeline running…' : 'help, pipeline run, projects…'}
          aria-label="Terminal command"
          autoComplete="off"
          spellCheck={false}
          disabled={busy}
        />
        <button type="submit" className="console-run" disabled={busy} aria-label="Run command">
          <CornerDownLeft size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="console-clear"
          onClick={() => {
            setLines([]);
            inputRef.current?.focus();
          }}
          aria-label="Clear terminal"
        >
          <Trash2 size={14} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

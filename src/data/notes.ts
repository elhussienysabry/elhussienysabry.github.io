import { caseStudies } from '@/data/portfolio';

export interface NoteEntry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  concepts: string[];
}

export interface TodoItem {
  id: string;
  title: string;
  detail: string;
  due: string;
  done: boolean;
}

/** The published notes. This file is the source of truth for the site. */
export const defaultNotes: NoteEntry[] = caseStudies.map((study) => ({
  id: study.id,
  title: study.title,
  subtitle: study.subtitle,
  description: study.description,
  color: study.color,
  concepts: [...study.concepts],
}));

/** Three things on the desk right now, with the check that proves them done. */
export const defaultTodos: TodoItem[] = [
  {
    id: 'delta-log-note',
    title: 'Write the Delta Lake log walkthrough',
    detail:
      'Explain how _delta_log commits, OPTIMIZE and time travel read the same files. One diagram, one failing example, under 900 words.',
    due: '2026-12-20',
    done: false,
  },
  {
    id: 'retailflow-drift-test',
    title: 'Add a schema-drift test to RetailFlow CI',
    detail:
      'Fail the build when an added or retyped column breaks a dbt model. Reuse the existing fixture set so the test runs in under ten seconds.',
    due: '2027-01-10',
    done: false,
  },
  {
    id: 'spark-partitions',
    title: 'Measure shuffle partitions in the Spark lab',
    detail:
      'Run the same job at 8, 24 and 64 shuffle partitions on the three-node cluster. Record spill size and wall time in the lab log.',
    due: '2027-01-24',
    done: false,
  },
];

const STORE_KEY = 'es-notes-v1';
const OWNER_KEY = 'es-notes-owner';

/** Set VITE_NOTES_KEY to change the passphrase. Without it, the default is used. */
export const ownerKey: string = import.meta.env.VITE_NOTES_KEY || 'elhussieny';

export type NotesState = {
  notes: NoteEntry[];
  todos: TodoItem[];
};

export const defaultState: NotesState = {
  notes: defaultNotes,
  todos: defaultTodos,
};

function cleanNote(value: unknown): NoteEntry | null {
  if (!value || typeof value !== 'object') return null;
  const note = value as Record<string, unknown>;
  if (
    typeof note.id !== 'string' ||
    typeof note.title !== 'string' ||
    typeof note.subtitle !== 'string' ||
    typeof note.description !== 'string'
  ) {
    return null;
  }
  return {
    id: note.id,
    title: note.title,
    subtitle: note.subtitle,
    description: note.description,
    color: typeof note.color === 'string' ? note.color : '#b8a17c',
    concepts: Array.isArray(note.concepts)
      ? note.concepts.filter((item): item is string => typeof item === 'string')
      : [],
  };
}

function cleanTodo(value: unknown): TodoItem | null {
  if (!value || typeof value !== 'object') return null;
  const todo = value as Record<string, unknown>;
  if (typeof todo.id !== 'string' || typeof todo.title !== 'string') return null;
  return {
    id: todo.id,
    title: todo.title,
    detail: typeof todo.detail === 'string' ? todo.detail : '',
    due: typeof todo.due === 'string' ? todo.due : '',
    done: todo.done === true,
  };
}

export function loadNotes(): NotesState {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as { notes?: unknown; todos?: unknown };
    const notes = Array.isArray(parsed.notes)
      ? parsed.notes.map(cleanNote).filter((note): note is NoteEntry => note !== null)
      : [];
    const todos = Array.isArray(parsed.todos)
      ? parsed.todos.map(cleanTodo).filter((todo): todo is TodoItem => todo !== null)
      : [];
    if (!notes.length) return defaultState;
    return { notes, todos: todos.length ? todos : defaultTodos };
  } catch {
    return defaultState;
  }
}

export function saveNotes(state: NotesState): boolean {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetNotes(): void {
  try {
    window.localStorage.removeItem(STORE_KEY);
  } catch {
    /* Storage is blocked. The defaults still render. */
  }
}

export function isOwner(): boolean {
  try {
    return window.sessionStorage.getItem(OWNER_KEY) === 'yes';
  } catch {
    return false;
  }
}

export function unlockOwner(key: string): boolean {
  if (key.trim() !== ownerKey) return false;
  try {
    window.sessionStorage.setItem(OWNER_KEY, 'yes');
  } catch {
    /* The page stays read-only when storage is blocked. */
  }
  return true;
}

export function lockOwner(): void {
  try {
    window.sessionStorage.removeItem(OWNER_KEY);
  } catch {
    /* Nothing to clear. */
  }
}

export function todoDue(iso: string): string {
  const then = new Date(`${iso}T00:00:00`).getTime();
  if (Number.isNaN(then)) return iso;
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(then);
}

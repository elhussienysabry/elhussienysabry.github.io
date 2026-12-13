/**
 * Guestbook data.
 *
 * Notes live behind a small JSON endpoint (`/api/guestbook`) so every visitor
 * reads the same wall. When that endpoint is not available — local Vite dev,
 * static hosting, or a missing deployment token — the wall falls back to this
 * browser's storage so the page still works and submissions are not lost.
 */

export interface GuestNote {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'es-guestbook-notes';
const MAX_NOTES = 80;

const welcomeNote: GuestNote = {
  id: 'welcome',
  name: 'Elhussieny',
  message: 'First note on the new board. Sign it if you stopped by — I read every line.',
  createdAt: '2026-11-01T09:00:00.000Z',
};

type NotesResult = {
  notes: GuestNote[];
  shared: boolean;
};

function readLocal(): GuestNote[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [welcomeNote];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [welcomeNote];
    return parsed.filter(
      (note): note is GuestNote =>
        !!note &&
        typeof note.id === 'string' &&
        typeof note.name === 'string' &&
        typeof note.message === 'string' &&
        typeof note.createdAt === 'string',
    );
  } catch {
    return [welcomeNote];
  }
}

function writeLocal(notes: GuestNote[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.slice(0, MAX_NOTES)));
  } catch {
    /* Storage can be full or blocked. The note still shows in the current tab. */
  }
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function isNote(value: unknown): value is GuestNote {
  if (!value || typeof value !== 'object') return false;
  const note = value as Record<string, unknown>;
  return (
    typeof note.id === 'string' &&
    typeof note.name === 'string' &&
    typeof note.message === 'string' &&
    typeof note.createdAt === 'string'
  );
}

export async function loadNotes(): Promise<NotesResult> {
  try {
    const response = await fetch('/api/guestbook', {
      headers: { accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`Guestbook responded ${response.status}`);
    const data = await readJson(response);
    const notes = (data as { notes?: unknown })?.notes;
    if (!Array.isArray(notes)) throw new Error('Guestbook returned no notes');
    return { notes: notes.filter(isNote), shared: true };
  } catch {
    return { notes: readLocal(), shared: false };
  }
}

export type AddNoteInput = {
  name: string;
  message: string;
  website?: string;
};

export type AddNoteResult = {
  note: GuestNote;
  shared: boolean;
};

export async function addNote(input: AddNoteInput): Promise<AddNoteResult> {
  try {
    const response = await fetch('/api/guestbook', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(input),
    });
    if (response.ok) {
      const data = await readJson(response);
      const note = (data as { note?: unknown })?.note;
      if (isNote(note)) return { note, shared: true };
      throw new Error('Guestbook returned an unexpected note');
    }
    if (response.status !== 404 && response.status !== 405 && response.status !== 501) {
      const data = (await readJson(response)) as { error?: string } | null;
      throw new Error(data?.error || 'The note could not be pinned.');
    }
    throw new Error('Guestbook endpoint is not available');
  } catch {
    const note: GuestNote = {
      id: `local-${Date.now().toString(36)}`,
      name: input.name.trim(),
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
    };
    const notes = [note, ...readLocal()];
    writeLocal(notes);
    return { note, shared: false };
  }
}

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

/** "today", "3 days ago", "2 months ago" — short and human, like the board. */
export function noteAge(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const days = Math.round((then - Date.now()) / 86_400_000);
  if (Math.abs(days) < 1) return 'today';
  if (Math.abs(days) < 30) return relative.format(days, 'day');
  const months = Math.round(days / 30);
  if (Math.abs(months) < 12) return relative.format(months, 'month');
  return relative.format(Math.round(days / 365), 'year');
}

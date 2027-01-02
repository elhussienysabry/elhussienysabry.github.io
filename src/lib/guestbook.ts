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
const OWNER_KEY = 'es-guestbook-owner';
const MAX_NOTES = 80;

// The wall API can live on another host (Vercel) while the pages are static.
// Set VITE_GUESTBOOK_API to its full URL at build time. GitHub Pages and local
// preview have no /api/guestbook route, so those hosts skip the request.
function resolveApiBase() {
  const configured = (import.meta.env.VITE_GUESTBOOK_API || '').replace(/\/$/, '');
  if (configured) return configured;
  if (typeof window === 'undefined') return '/api/guestbook';
  const host = window.location.hostname;
  const staticHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === 'elhussieny.site' ||
    host.endsWith('.github.io');
  return staticHost ? '' : '/api/guestbook';
}

const API_BASE = resolveApiBase();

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

export function ownerPassword(): string {
  try {
    return window.sessionStorage.getItem(OWNER_KEY) || '';
  } catch {
    return '';
  }
}

function saveOwnerPassword(password: string): void {
  try {
    if (password) window.sessionStorage.setItem(OWNER_KEY, password);
    else window.sessionStorage.removeItem(OWNER_KEY);
  } catch {
    /* Private mode can block storage. The owner can sign in again. */
  }
}

export function signOutOwner(): void {
  saveOwnerPassword('');
}

const NOT_RUNNING = 'The note wall is not connected here yet. No API answers /api/guestbook.';

async function ownerRequest(init: RequestInit, query = ''): Promise<Response> {
  const password = ownerPassword();
  if (!password) throw new Error('Sign in on /login first.');
  if (!API_BASE) throw new Error(NOT_RUNNING);
  return fetch(`${API_BASE}${query}`, {
    ...init,
    headers: {
      accept: 'application/json',
      'x-guestbook-admin': password,
      ...(init.headers || {}),
    },
  });
}

function isJson(response: Response): boolean {
  return (response.headers.get('content-type') || '').includes('application/json');
}

async function errorText(response: Response, fallback: string): Promise<string> {
  if (!isJson(response)) return NOT_RUNNING;
  const data = (await readJson(response)) as { error?: string } | null;
  return data?.error || fallback;
}

/** True when the stored password is still accepted by the API. */
export async function verifyOwner(): Promise<boolean> {
  const password = ownerPassword();
  if (!password || !API_BASE) return false;
  try {
    const response = await fetch(`${API_BASE}?admin=1`, {
      headers: { accept: 'application/json', 'x-guestbook-admin': password },
    });
    return response.ok && isJson(response);
  } catch {
    return false;
  }
}

/** Check the owner password, then keep it for this browser tab session. */
export async function signInOwner(password: string): Promise<void> {
  if (!API_BASE) throw new Error(NOT_RUNNING);
  let response: Response;
  try {
    response = await fetch(`${API_BASE}?admin=1`, {
      headers: { accept: 'application/json', 'x-guestbook-admin': password },
    });
  } catch {
    throw new Error('The wall could not be reached. Check the connection and try again.');
  }
  if (!isJson(response)) throw new Error(NOT_RUNNING);
  if (response.status === 401) throw new Error('That password did not match.');
  if (response.status === 503) throw new Error('The shared wall is not connected yet.');
  if (!response.ok) throw new Error('The wall could not check the password. Try again later.');
  saveOwnerPassword(password);
}

/** Edit the text of a note. The owner is signed in. */
export async function editNote(id: string, name: string, message: string): Promise<GuestNote> {
  const response = await ownerRequest({
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id, name, message }),
  });
  if (response.status === 401) {
    signOutOwner();
    throw new Error('Your sign-in ended. Sign in again on /login.');
  }
  if (!response.ok) throw new Error(await errorText(response, 'The note could not be edited.'));
  const data = (await readJson(response)) as { note?: unknown } | null;
  const note = data?.note;
  if (!isNote(note)) throw new Error('The wall returned an unexpected note.');
  return note;
}

/** Hide a note from the wall. The issue is closed, not erased. */
export async function hideNote(id: string): Promise<void> {
  const response = await ownerRequest({ method: 'DELETE' }, `?id=${encodeURIComponent(id)}`);
  if (response.status === 401) {
    signOutOwner();
    throw new Error('Your sign-in ended. Sign in again on /login.');
  }
  if (!response.ok) throw new Error(await errorText(response, 'The note could not be hidden.'));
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
  if (!API_BASE) return { notes: readLocal(), shared: false };
  try {
    const response = await fetch(API_BASE, {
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
  if (!API_BASE) {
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
  try {
    const response = await fetch(API_BASE, {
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

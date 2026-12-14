/**
 * Guestbook endpoint (Vercel serverless function).
 *
 * Notes are stored as issues in a GitHub repository, the same trick the
 * reference site uses. A note is public while its issue is open; closing the
 * issue hides it. No database and no extra service to run.
 *
 * Environment:
 *   GUESTBOOK_GITHUB_TOKEN    fine-grained token with Issues read/write on the repo
 *   GUESTBOOK_GITHUB_REPO     "owner/repo" that holds the notes
 *   GUESTBOOK_ADMIN_PASSWORD  password for the owner login on /login
 *   GUESTBOOK_ALLOWED_ORIGIN  the site that may call this endpoint, e.g. https://elhussieny.site
 *
 * Without the GitHub variables the endpoint answers 503 and the page falls back
 * to notes saved in the visitor's browser.
 *
 * Routes, all on this one file:
 *   GET    ?admin=1   check the owner password (header x-guestbook-admin)
 *   GET               list public notes
 *   POST              add a note
 *   PUT               edit a note   { id, name, message }   owner only
 *   DELETE ?id=123    hide a note (closes the issue)        owner only
 */

import { timingSafeEqual } from 'node:crypto';

const API = 'https://api.github.com';
const LABEL = 'guestbook';
const MAX_NAME = 40;
const MAX_MESSAGE = 280;
const RATE_LIMIT = 4;
const RATE_WINDOW = 10 * 60 * 1000;

const hits = new Map();
const signInHits = new Map();

function rateLimited(ip, log = hits, limit = RATE_LIMIT) {
  const now = Date.now();
  const recent = (log.get(ip) || []).filter((time) => now - time < RATE_WINDOW);
  if (recent.length >= limit) {
    log.set(ip, recent);
    return true;
  }
  recent.push(now);
  log.set(ip, recent);
  if (log.size > 500) log.delete(log.keys().next().value);
  return false;
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}

function clean(value, max) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);
}

function toNote(issue) {
  const name = (issue.title || '').replace(/^Guestbook\s*·\s*/i, '').trim() || 'Anonymous';
  return {
    id: String(issue.number),
    name,
    message: (issue.body || '').split('\n\n---')[0].trim(),
    createdAt: issue.created_at,
  };
}

function githubConfig() {
  const token = process.env.GUESTBOOK_GITHUB_TOKEN;
  const repo = process.env.GUESTBOOK_GITHUB_REPO;
  if (!token || !repo) return null;
  return { token, repo };
}

const ADMIN_PASSWORD = process.env.GUESTBOOK_ADMIN_PASSWORD || '';

const ORIGINS = [
  'https://elhussieny.site',
  'https://www.elhussieny.site',
  'http://localhost:5180',
  'http://127.0.0.1:5180',
  ...(process.env.GUESTBOOK_ALLOWED_ORIGIN || '').split(','),
]
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

function applyCors(req, res) {
  const origin = (req.headers?.origin || '').replace(/\/$/, '');
  res.setHeader('Vary', 'Origin');
  if (origin && ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'content-type, x-guestbook-admin');
  res.setHeader('Access-Control-Max-Age', '600');
}

function passwordMatches(value, expected) {
  if (typeof value !== 'string' || !value || !expected) return false;
  const given = Buffer.from(value);
  const wanted = Buffer.from(expected);
  if (given.length !== wanted.length) return false;
  try {
    return timingSafeEqual(given, wanted);
  } catch {
    return false;
  }
}

function isOwner(req) {
  return passwordMatches(req.headers?.['x-guestbook-admin'], ADMIN_PASSWORD);
}

function noteId(value) {
  const id = String(value || '').trim();
  return /^\d{1,12}$/.test(id) ? id : '';
}

async function github(path, config, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${config.token}`,
      'user-agent': 'elhussieny-guestbook',
      'x-github-api-version': '2022-11-28',
      ...(options.headers || {}),
    },
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`GitHub API ${response.status}: ${detail.slice(0, 200)}`);
  }
  return response.json();
}

export default async function handler(req, res) {
  applyCors(req, res);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const config = githubConfig();
  if (!config) {
    res.status(503).json({ error: 'The shared wall is not connected yet.' });
    return;
  }

  if (req.method === 'GET') {
    if (req.query?.admin) {
      const ip =
        (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
        req.socket?.remoteAddress ||
        'unknown';
      if (rateLimited(ip, signInHits, 10)) {
        res.status(429).json({ error: 'Too many sign-in tries. Wait a few minutes.' });
        return;
      }
      if (!isOwner(req)) {
        res.status(401).json({ error: 'That password did not match.' });
        return;
      }
      res.status(200).json({ owner: true });
      return;
    }

    try {
      const issues = await github(
        `/repos/${config.repo}/issues?state=open&labels=${LABEL}&sort=created&direction=desc&per_page=60`,
        config,
      );
      const notes = (Array.isArray(issues) ? issues : [])
        .filter((issue) => !issue.pull_request)
        .map(toNote);
      res.status(200).json({ notes });
    } catch {
      res.status(502).json({ error: 'The shared wall could not be loaded.' });
    }
    return;
  }

  if (req.method === 'POST') {
    const ip =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      'unknown';

    if (rateLimited(ip)) {
      res.status(429).json({ error: 'Too many notes from this address. Try again in a few minutes.' });
      return;
    }

    const body = readBody(req);
    const name = clean(body.name, MAX_NAME);
    const message = clean(body.message, MAX_MESSAGE);
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';

    if (honeypot) {
      res.status(400).json({ error: 'The note could not be pinned.' });
      return;
    }
    if (name.length < 2) {
      res.status(400).json({ error: 'Please add a name of at least 2 characters.' });
      return;
    }
    if (message.length < 2) {
      res.status(400).json({ error: 'Please write a note first.' });
      return;
    }

    try {
      const issue = await github(`/repos/${config.repo}/issues`, config, {
        method: 'POST',
        body: JSON.stringify({
          title: `Guestbook · ${name}`.slice(0, 120),
          body: `${message}\n\n---\nSigned from elhussieny.site · ${new Date().toISOString()}`,
          labels: [LABEL],
        }),
      });
      res.status(201).json({ note: toNote(issue) });
    } catch {
      res.status(502).json({ error: 'The note could not be pinned. Please try again.' });
    }
    return;
  }

  if (req.method === 'PUT') {
    if (!isOwner(req)) {
      res.status(401).json({ error: 'Sign in to edit notes.' });
      return;
    }

    const body = readBody(req);
    const id = noteId(body.id);
    const name = clean(body.name, MAX_NAME);
    const message = clean(body.message, MAX_MESSAGE);

    if (!id) {
      res.status(400).json({ error: 'A note id is required.' });
      return;
    }
    if (name.length < 2) {
      res.status(400).json({ error: 'Please add a name of at least 2 characters.' });
      return;
    }
    if (message.length < 2) {
      res.status(400).json({ error: 'Please write a note first.' });
      return;
    }

    try {
      const issue = await github(`/repos/${config.repo}/issues/${id}`, config, {
        method: 'PATCH',
        body: JSON.stringify({
          title: `Guestbook · ${name}`.slice(0, 120),
          body: `${message}\n\n---\nEdited by the owner · ${new Date().toISOString()}`,
        }),
      });
      res.status(200).json({ note: toNote(issue) });
    } catch {
      res.status(502).json({ error: 'The note could not be edited. Please try again.' });
    }
    return;
  }

  if (req.method === 'DELETE') {
    if (!isOwner(req)) {
      res.status(401).json({ error: 'Sign in to hide notes.' });
      return;
    }

    const id = noteId(req.query?.id);
    if (!id) {
      res.status(400).json({ error: 'A note id is required.' });
      return;
    }

    try {
      // GitHub does not delete issues. Closing the issue removes the note from
      // the wall and keeps a record of what was removed.
      await github(`/repos/${config.repo}/issues/${id}`, config, {
        method: 'PATCH',
        body: JSON.stringify({ state: 'closed', state_reason: 'not_planned' }),
      });
      res.status(200).json({ hidden: id });
    } catch {
      res.status(502).json({ error: 'The note could not be hidden. Please try again.' });
    }
    return;
  }

  res.setHeader('Allow', 'GET, POST, PUT, DELETE, OPTIONS');
  res.status(405).json({ error: 'Method not allowed.' });
}

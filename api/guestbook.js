/**
 * Guestbook endpoint (Vercel serverless function).
 *
 * Notes are stored as issues in a GitHub repository, the same trick the
 * reference site uses. A note is public while its issue is open; close the
 * issue to hide it. No database and no extra service to run.
 *
 * Environment:
 *   GUESTBOOK_GITHUB_TOKEN  fine-grained token with Issues read/write on the repo
 *   GUESTBOOK_GITHUB_REPO   "owner/repo" that holds the notes
 *
 * Without both variables the endpoint answers 503 and the page falls back to
 * notes saved in the visitor's browser.
 */

const API = 'https://api.github.com';
const LABEL = 'guestbook';
const MAX_NAME = 40;
const MAX_MESSAGE = 280;
const RATE_LIMIT = 4;
const RATE_WINDOW = 10 * 60 * 1000;

const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < RATE_WINDOW);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) hits.delete(hits.keys().next().value);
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

  res.setHeader('Allow', 'GET, POST, OPTIONS');
  res.status(405).json({ error: 'Method not allowed.' });
}

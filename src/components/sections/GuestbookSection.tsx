import React from 'react';
import { Check, Loader2, Pin, RotateCw } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { addNote, loadNotes, noteAge, type GuestNote } from '@/lib/guestbook';

const MAX_MESSAGE = 280;
const MAX_NAME = 40;
const TONES = ['#f0d477', '#a9dcb8', '#9fc6e8', '#f2a6b4', '#e8d5b5', '#cdb18a'];

type Status =
  | { kind: 'idle' }
  | { kind: 'pinning' }
  | { kind: 'pinned'; shared: boolean }
  | { kind: 'error'; message: string };

/**
 * "Pass me a note" — the public wall. Notes come from the guestbook endpoint;
 * without it they stay in this browser and the form says so.
 */
export function GuestbookSection() {
  const [notes, setNotes] = React.useState<GuestNote[]>([]);
  const [shared, setShared] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [name, setName] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [status, setStatus] = React.useState<Status>({ kind: 'idle' });
  const [attempted, setAttempted] = React.useState(false);
  const formId = React.useId();

  React.useEffect(() => {
    let alive = true;
    loadNotes().then((result) => {
      if (!alive) return;
      setNotes(result.notes);
      setShared(result.shared);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const noteCount = notes.length;
  const countLabel = `${String(noteCount).padStart(2, '0')} ${noteCount === 1 ? 'note' : 'notes'} pinned`;

  const nameTooShort = name.trim().length < 2;
  const messageTooShort = message.trim().length < 2;
  const invalid = nameTooShort || messageTooShort;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (invalid || status.kind === 'pinning') return;

    setStatus({ kind: 'pinning' });
    try {
      const result = await addNote({ name, message, website });
      setNotes((current) => [result.note, ...current.filter((note) => note.id !== result.note.id)]);
      setShared(result.shared);
      setName('');
      setMessage('');
      setWebsite('');
      setAttempted(false);
      setStatus({ kind: 'pinned', shared: result.shared });
    } catch (error) {
      setStatus({
        kind: 'error',
        message: error instanceof Error ? error.message : 'The note could not be pinned.',
      });
    }
  };

  return (
    <Section
      id="guestbook"
      index="05"
      kicker="Guestbook"
      title={
        <>
          Pass me <em>a note.</em>
        </>
      }
      lede="The board is public. Say hello, tell me what you are building, or point out a mistake — I read every note."
      meta={
        <>
          {countLabel}
          <br />
          <b>No account needed</b>
          <br />
          Notes stay public
        </>
      }
    >
      <div className="guest-layout">
        <form className="guest-form" onSubmit={submit} aria-describedby={`${formId}-hint`}>
          <span className="guest-tape" aria-hidden="true" />
          <p className="guest-kicker">Leave a line</p>

          <label className="guest-field" htmlFor={`${formId}-name`}>
            <span>Your name</span>
            <input
              id={`${formId}-name`}
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={MAX_NAME}
              autoComplete="name"
              placeholder="Who is signing?"
              aria-invalid={attempted && nameTooShort}
            />
          </label>

          <label className="guest-field" htmlFor={`${formId}-message`}>
            <span>Your note</span>
            <textarea
              id={`${formId}-message`}
              name="message"
              value={message}
              onChange={(event) => setMessage(event.target.value.slice(0, MAX_MESSAGE))}
              maxLength={MAX_MESSAGE}
              rows={4}
              placeholder="A hello, a question, a correction…"
              aria-invalid={attempted && messageTooShort}
            />
          </label>

          <label className="guest-honeypot" aria-hidden="true">
            <span>Website</span>
            <input
              tabIndex={-1}
              autoComplete="off"
              name="website"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </label>

          <div className="guest-form-foot">
            <span className="guest-count" aria-hidden="true">
              {String(message.length).padStart(3, '0')} / {MAX_MESSAGE}
            </span>
            <button type="submit" className="guest-submit" disabled={status.kind === 'pinning'}>
              {status.kind === 'pinning' ? (
                <Loader2 size={15} className="guest-spin" aria-hidden="true" />
              ) : (
                <Pin size={15} aria-hidden="true" />
              )}
              {status.kind === 'pinning' ? 'Pinning…' : 'Pin to the wall'}
            </button>
          </div>

          <p className="guest-hint" id={`${formId}-hint`}>
            {shared
              ? 'Your note is public. Keep it kind and short.'
              : 'This preview keeps notes in your browser. Connect the guestbook API to share them.'}
          </p>

          <p className="guest-status" role="status" aria-live="polite">
            {status.kind === 'pinned' && (
              <>
                <Check size={13} aria-hidden="true" />
                {status.shared
                  ? 'Pinned. Thank you for signing the board.'
                  : 'Saved on this device. It will show here after a reload.'}
              </>
            )}
            {status.kind === 'error' && (
              <>
                <RotateCw size={13} aria-hidden="true" />
                {status.message}
              </>
            )}
            {attempted && invalid && status.kind !== 'pinning' && (
              <>Add a name and a note of at least two characters.</>
            )}
          </p>
        </form>

        <div className="guest-wall-wrap">
          <div className="guest-wall-head">
            <span>
              {loading
                ? 'Reading the board…'
                : `${noteCount} ${noteCount === 1 ? 'note' : 'notes'} pinned`}
            </span>
            <span className="guest-wall-rule" aria-hidden="true" />
            <span>Newest first</span>
          </div>

          {loading ? (
            <div className="guest-wall" aria-hidden="true">
              {[0, 1, 2, 3].map((item) => (
                <div className="guest-note guest-note--ghost" key={item} />
              ))}
            </div>
          ) : notes.length === 0 ? (
            <p className="guest-empty">
              The board is blank. <span>Yours can be the first note.</span>
            </p>
          ) : (
            <ul className="guest-wall">
              {notes.map((note, index) => (
                <li
                  className="guest-note"
                  key={note.id}
                  style={{ '--sticky': TONES[index % TONES.length] } as React.CSSProperties}
                >
                  <span className="guest-pin" aria-hidden="true" />
                  <p className="guest-note-body">{note.message}</p>
                  <p className="guest-note-meta">
                    <span>— {note.name}</span>
                    <time dateTime={note.createdAt}>{noteAge(note.createdAt)}</time>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

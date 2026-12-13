import React from 'react';
import { Check, KeyRound, Lock, Plus, RotateCcw, Save } from 'lucide-react';
import {
  defaultState,
  isOwner,
  loadNotes,
  lockOwner,
  resetNotes,
  saveNotes,
  todoDue,
  unlockOwner,
  type NoteEntry,
  type NotesState,
  type TodoItem,
} from '@/data/notes';

type SaveState = 'idle' | 'saved' | 'failed';

/**
 * The notes wall. Visitors read; the owner unlocks a local editor with the
 * passphrase. Edits stay in this browser — src/data/notes.ts is the published
 * copy, so a change goes to every reader only after it is saved there.
 */
export function NotesBoard() {
  const [state, setState] = React.useState<NotesState>(defaultState);
  const [owner, setOwner] = React.useState(false);
  const [asking, setAsking] = React.useState(false);
  const [key, setKey] = React.useState('');
  const [keyError, setKeyError] = React.useState('');
  const [save, setSave] = React.useState<SaveState>('idle');

  React.useEffect(() => {
    setState(loadNotes());
    setOwner(isOwner());
  }, []);

  const updateNote = (id: string, patch: Partial<NoteEntry>) => {
    setState((current) => ({
      ...current,
      notes: current.notes.map((note) => (note.id === id ? { ...note, ...patch } : note)),
    }));
    setSave('idle');
  };

  const updateTodo = (id: string, patch: Partial<TodoItem>) => {
    setState((current) => ({
      ...current,
      todos: current.todos.map((todo) => (todo.id === id ? { ...todo, ...patch } : todo)),
    }));
    setSave('idle');
  };

  const unlock = (event: React.FormEvent) => {
    event.preventDefault();
    if (unlockOwner(key)) {
      setOwner(true);
      setAsking(false);
      setKey('');
      setKeyError('');
      return;
    }
    setKeyError('That key does not open the notes.');
  };

  const persist = () => {
    setSave(saveNotes(state) ? 'saved' : 'failed');
  };

  const revert = () => {
    resetNotes();
    setState(defaultState);
    setSave('idle');
  };

  const done = state.todos.filter((todo) => todo.done).length;
  const total = state.todos.length;

  return (
    <div className="notes-board">
      <div className="notes-bar">
        <p className="guest-kicker">
          Engineering notes <span className="notes-count">{String(state.notes.length).padStart(2, '0')}</span>
        </p>

        {owner ? (
          <div className="notes-owner">
            <span className="notes-owner-tag">
              <KeyRound size={11} aria-hidden="true" /> Owner mode
            </span>
            <button type="button" className="notes-btn" onClick={persist}>
              <Save size={13} aria-hidden="true" /> Save
            </button>
            <button type="button" className="notes-btn" onClick={revert}>
              <RotateCcw size={13} aria-hidden="true" /> Revert
            </button>
            <button
              type="button"
              className="notes-btn"
              onClick={() => {
                lockOwner();
                setOwner(false);
                setState(loadNotes());
              }}
            >
              <Lock size={13} aria-hidden="true" /> Lock
            </button>
          </div>
        ) : (
          <button type="button" className="notes-btn" onClick={() => setAsking((open) => !open)}>
            <Lock size={13} aria-hidden="true" /> Owner edit
          </button>
        )}
      </div>

      {asking && !owner && (
        <form className="notes-key" onSubmit={unlock}>
          <label htmlFor="notes-key">Owner passphrase</label>
          <input
            id="notes-key"
            type="password"
            value={key}
            onChange={(event) => {
              setKey(event.target.value);
              setKeyError('');
            }}
            autoComplete="current-password"
            placeholder="Passphrase"
            aria-invalid={!!keyError}
          />
          <button type="submit" className="notes-btn">
            Unlock
          </button>
          {keyError && (
            <p className="notes-key-error" role="status">
              {keyError}
            </p>
          )}
        </form>
      )}

      {owner && (
        <p className="notes-save" role="status" aria-live="polite">
          {save === 'saved' && (
            <>
              <Check size={12} aria-hidden="true" /> Saved in this browser. Copy the text into
              src/data/notes.ts to publish it.
            </>
          )}
          {save === 'failed' && <>Storage is blocked in this browser, so the edit is not saved.</>}
          {save === 'idle' && (
            <>You can edit every field. Nothing is public until it is saved in the source file.</>
          )}
        </p>
      )}

      <div className="notes">
        {state.notes.map((note, index) =>
          owner ? (
            <article className="note note--edit" key={note.id} style={{ '--note': note.color } as React.CSSProperties}>
              <span className="note-n">N{String(index + 1).padStart(2, '0')}</span>
              <label className="note-field">
                <span>Title</span>
                <input value={note.title} onChange={(event) => updateNote(note.id, { title: event.target.value })} />
              </label>
              <label className="note-field">
                <span>Subtitle</span>
                <input
                  value={note.subtitle}
                  onChange={(event) => updateNote(note.id, { subtitle: event.target.value })}
                />
              </label>
              <label className="note-field">
                <span>Text</span>
                <textarea
                  rows={5}
                  value={note.description}
                  onChange={(event) => updateNote(note.id, { description: event.target.value })}
                />
              </label>
              <label className="note-field">
                <span>Concepts, comma separated</span>
                <input
                  value={note.concepts.join(', ')}
                  onChange={(event) =>
                    updateNote(note.id, {
                      concepts: event.target.value
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </label>
            </article>
          ) : (
            <details
              className="note"
              key={note.id}
              style={{ '--note': note.color } as React.CSSProperties}
            >
              <summary>
                <span className="note-n">N{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <span className="note-title">{note.title}</span>
                  <span className="note-sub">{note.subtitle}</span>
                </span>
                <Plus className="note-x" size={15} aria-hidden="true" />
              </summary>
              <div className="note-body">
                <p>{note.description}</p>
                <div className="concepts">
                  {note.concepts.map((concept) => (
                    <span key={concept}>{concept}</span>
                  ))}
                </div>
              </div>
            </details>
          ),
        )}
      </div>

      <section className="todos" aria-labelledby="todos-title">
        <div className="todos-head">
          <h2 id="todos-title">On the desk</h2>
          <span>
            {done}/{total} done
          </span>
        </div>
        <ol className="todo-list">
          {state.todos.map((todo, index) => (
            <li className={`todo${todo.done ? ' todo--done' : ''}`} key={todo.id}>
              <label className="todo-check">
                <input
                  type="checkbox"
                  checked={todo.done}
                  disabled={!owner}
                  onChange={(event) => updateTodo(todo.id, { done: event.target.checked })}
                  aria-label={`Mark "${todo.title}" as done`}
                />
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </label>
              <div className="todo-body">
                {owner ? (
                  <>
                    <input
                      className="todo-input"
                      value={todo.title}
                      onChange={(event) => updateTodo(todo.id, { title: event.target.value })}
                      aria-label="To-do title"
                    />
                    <textarea
                      className="todo-input"
                      rows={2}
                      value={todo.detail}
                      onChange={(event) => updateTodo(todo.id, { detail: event.target.value })}
                      aria-label="To-do detail"
                    />
                  </>
                ) : (
                  <>
                    <h3>{todo.title}</h3>
                    <p>{todo.detail}</p>
                  </>
                )}
                <p className="todo-due">
                  Target <time dateTime={todo.due}>{todoDue(todo.due)}</time>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

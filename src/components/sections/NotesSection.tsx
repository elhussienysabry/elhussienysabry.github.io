import React from 'react';
import { Plus } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { defaultNotes, defaultState, loadNotes, type NoteEntry } from '@/data/notes';

/**
 * Engineering notes on the home page, as a native disclosure list. The owner
 * editor and the to-dos live on /notes; this list is the public copy.
 */
export function NotesSection() {
  const [notes, setNotes] = React.useState<NoteEntry[]>(defaultNotes);

  React.useEffect(() => {
    setNotes(loadNotes().notes);
  }, []);

  return (
    <Section
      id="notes"
      index="05"
      kicker="Engineering notes"
      title={
        <>
          How the systems <em>actually work.</em>
        </>
      }
      lede="Short, honest explanations of the concepts I keep coming back to — written while learning them."
      meta={
        <>
          <b>{String(notes.length).padStart(2, '0')} notes</b>
          <br />
          {defaultState.todos.length} to-dos on the desk
          <br />
          Open one to read
        </>
      }
    >
      <div className="notes">
        {notes.map((note, index) => (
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
        ))}
      </div>
    </Section>
  );
}

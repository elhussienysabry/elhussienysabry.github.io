import React from 'react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { NotesBoard } from '@/components/notes/NotesBoard';
import { defaultNotes, defaultTodos } from '@/data/notes';

export function NotesPage() {
  return (
    <PageShell className="notes-page">
      <PageHeader
        kicker="Notes · working desk"
        title={
          <>
            What I am <em>learning.</em>
          </>
        }
        lede="Short explanations of the systems I keep coming back to, plus the three things on my desk this month. The owner can unlock an editor; visitors can read every line."
        meta={
          <>
            <b>{String(defaultNotes.length).padStart(2, '0')} notes</b>
            <br />
            {defaultTodos.length} to-dos
            <br />
            Edited by the owner
          </>
        }
      />
      <NotesBoard />
    </PageShell>
  );
}

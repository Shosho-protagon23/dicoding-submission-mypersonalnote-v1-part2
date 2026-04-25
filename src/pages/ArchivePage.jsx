import React from 'react';
import Navigation from '../components/Navigation';
import NotesList from '../components/NotesList';
import { getArchivedNotes } from '../utils/local-data';

function ArchivePage() {
  const archivedNotes = getArchivedNotes();

  return (
    <>
      <Navigation />
      <main>
        <h2>Arsip</h2>
        <NotesList
          notes={archivedNotes}
          emptyMessage="Arsip kosong"
        />
      </main>
    </>
  );
}

export default ArchivePage;

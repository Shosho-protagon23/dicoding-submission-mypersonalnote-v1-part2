import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navigation from '../components/Navigation';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';
import { getActiveNotes } from '../utils/local-data';

function HomePage() {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const activeNotes = getActiveNotes();
  const filteredNotes = keyword
    ? activeNotes.filter((note) =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
      )
    : activeNotes;

  return (
    <>
      <Navigation />
      <main>
        <h2>Catatan Aktif</h2>
        <SearchBar />
        <NotesList
          notes={filteredNotes}
          emptyMessage={keyword ? `Tidak ada catatan dengan kata kunci "${keyword}"` : 'Tidak ada catatan'}
        />
      </main>
      <div className="homepage__action">
        <Link to="/notes/new">
          <button className="action" title="Tambah catatan baru">✏️</button>
        </Link>
      </div>
    </>
  );
}

export default HomePage;

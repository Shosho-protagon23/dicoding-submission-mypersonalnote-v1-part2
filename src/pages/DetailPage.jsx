import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import parser from 'html-react-parser';
import Navigation from '../components/Navigation';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = getNote(id);

  if (!note) {
    return (
      <>
        <Navigation />
        <main>
          <div className="detail-page">
            <p style={{ color: 'var(--on-background-grey)', textAlign: 'center', marginTop: '64px' }}>
              Catatan tidak ditemukan.
            </p>
          </div>
        </main>
      </>
    );
  }

  function onDeleteHandler() {
    deleteNote(id);
    navigate('/');
  }

  function onArchiveHandler() {
    if (note.archived) {
      unarchiveNote(id);
    } else {
      archiveNote(id);
    }
    navigate(note.archived ? '/' : '/archives');
  }

  return (
    <>
      <Navigation />
      <main>
        <div className="detail-page">
          <h1 className="detail-page__title">{note.title}</h1>
          <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
          <div className="detail-page__body">{parser(note.body)}</div>
        </div>
      </main>
      <div className="detail-page__action">
        <button
          className="action"
          title={note.archived ? 'Batalkan Arsip' : 'Arsipkan'}
          onClick={onArchiveHandler}
        >
          {note.archived ? '📤' : '📥'}
        </button>
        <button
          className="action"
          title="Hapus catatan"
          onClick={onDeleteHandler}
          style={{ backgroundColor: 'var(--error)', color: '#fff' }}
        >
          🗑️
        </button>
      </div>
    </>
  );
}

export default DetailPage;

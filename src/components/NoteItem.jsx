import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils';

const COLORS = [
  '#BB86FC', '#03DAC6', '#F39C12', '#CF6679',
  '#64B5F6', '#81C784', '#FFB74D', '#E57373',
];

function getColor(id) {
  const index = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return COLORS[index % COLORS.length];
}

function NoteItem({ note }) {
  return (
    <Link to={`/notes/${note.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div
        className="note-item"
        style={{ borderTopColor: getColor(note.id) }}
      >
        <h3 className="note-item__title">{note.title}</h3>
        <p className="note-item__createdAt">{showFormattedDate(note.createdAt)}</p>
        <p className="note-item__body">{note.body.replace(/<[^>]*>/g, '')}</p>
      </div>
    </Link>
  );
}

export default NoteItem;

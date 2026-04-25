import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';

function NotFoundPage() {
  return (
    <>
      <Navigation />
      <main style={{ textAlign: 'center', paddingTop: '64px' }}>
        <h1 style={{ fontSize: '96px', margin: '0' }}>404</h1>
        <p style={{ fontSize: '24px', color: 'var(--on-background-grey)', margin: '16px 0' }}>
          Halaman tidak ditemukan
        </p>
        <Link to="/" style={{ fontSize: '18px' }}>← Kembali ke beranda</Link>
      </main>
    </>
  );
}

export default NotFoundPage;

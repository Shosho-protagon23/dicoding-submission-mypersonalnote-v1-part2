import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <header>
      <h1>
        <Link to="/" style={{ textDecoration: 'none' }}>📝 Catatan</Link>
      </h1>
      <nav className="navigation">
        <ul>
          <li>
            <Link to="/" title="Catatan Aktif">🏠</Link>
          </li>
          <li>
            <Link to="/archives" title="Arsip">🗄️</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;

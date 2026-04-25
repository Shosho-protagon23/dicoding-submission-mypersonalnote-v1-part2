import React from 'react';
import { useSearchParams } from 'react-router-dom';

function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  function onKeywordChangeHandler(event) {
    const value = event.target.value;
    if (value) {
      setSearchParams({ keyword: value });
    } else {
      setSearchParams({});
    }
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Cari catatan berdasarkan judul..."
        value={keyword}
        onChange={onKeywordChangeHandler}
      />
    </div>
  );
}

export default SearchBar;

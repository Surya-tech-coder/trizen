import React, { useEffect, useState, useRef, useCallback } from 'react';

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const ref = useRef();
  const controllerRef = useRef(null);

  const handleClickOutside = useCallback((e) => {
    if (ref.current && !ref.current.contains(e.target)) {
      setShow(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [handleClickOutside]);

  useEffect(() => {
    setError(null);
    if (!q.trim()) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    controllerRef.current = new AbortController();
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        const url = new URL('/search', window.location.origin);
        url.searchParams.append('q', q);

        const response = await fetch(url.toString(), {
          signal: controllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setSuggestions(Array.isArray(data) ? data : []);
        setShow(true);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to fetch suggestions');
          setSuggestions([]);
        }
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
    };
  }, [q]);

  const handleSelectSuggestion = (name) => {
    setQ(name);
    setShow(false);
    setSuggestions([]);
    if (typeof onSearch === 'function') onSearch(name);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const term = q.trim();
      setShow(false);
      setSuggestions([]);
      if (typeof onSearch === 'function') onSearch(term);
    }
  };

  return (
    <div className="searchbar" ref={ref}>
      <input
        className="search-input"
        placeholder="Search products, brands and more"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => q.trim() && setShow(true)}
        aria-label="Search products"
        aria-autocomplete="list"
        aria-expanded={show}
        aria-controls="suggestions-list"
      />

      {loading && <div className="loading">Searching...</div>}
      {error && <div className="error">{error}</div>}

      {show && suggestions.length > 0 && (
        <ul
          className="suggestions"
          id="suggestions-list"
          role="listbox"
        >
          {suggestions.map((s) => (
            <li
              key={s.id || s._id}
              onClick={() => handleSelectSuggestion(s.name)}
              role="option"
              className="suggestion-item"
            >
              {s.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

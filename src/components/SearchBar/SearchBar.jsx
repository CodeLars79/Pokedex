
import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './SearchBar.module.css';
import { useSearch } from '../../hooks/useSearch';
import { capitalize, extractIdFromUrl } from '../../utils/helpers';

export function SearchBar({ placeholder = 'Search Pokémon…', onClose }) {
  const { query, setQuery, results, loading } = useSearch();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleSelect = (name) => {
    navigate(`/pokemon/${name}`);
    setQuery('');
    onClose?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/pokemon/${query.trim().toLowerCase()}`);
      setQuery('');
      onClose?.();
    }
    if (e.key === 'Escape') { setQuery(''); onClose?.(); }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputRow}>
        <span className={styles.icon}>🔍</span>
        <input
          ref={inputRef}
          className={styles.input}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search Pokémon"
          autoComplete="off"
        />
        {query && (
          <button className={styles.clear} onClick={() => setQuery('')} aria-label="Clear search">✕</button>
        )}
      </div>
      {(results.length > 0 || (loading && query)) && (
        <ul className={styles.dropdown} role="listbox">
          {loading && <li className={styles.loadingItem}>Searching…</li>}
          {results.map(r => {
            const id = extractIdFromUrl(r.url);
            return (
              <li key={r.name} className={styles.item} role="option" onClick={() => handleSelect(r.name)}>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                  alt={r.name}
                  width={32}
                  height={32}
                />
                <span>{capitalize(r.name)}</span>
                <span className={styles.id}>#{String(id).padStart(4,'0')}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

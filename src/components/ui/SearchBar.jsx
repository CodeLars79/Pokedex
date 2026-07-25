import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../hooks';
import { searchPokemon } from '../../services/api';
import { capitalizeFirst, formatPokemonId, getPokemonArtwork } from '../../utils/pokemonUtils';
import styles from './SearchBar.module.css';

export default function SearchBar({ placeholder = 'Search Pokémon...', className = '', onSearch }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(query, 300);
  const navigate = useNavigate();
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!debounced || debounced.length < 2) {
      setSuggestions([]);
      return;
    }
    let active = true;
    setLoading(true);
    searchPokemon(debounced).then(results => {
      if (active) {
        setSuggestions(results.slice(0, 8));
        setLoading(false);
        setOpen(true);
      }
    }).catch(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [debounced]);

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (item) => {
    const name = item.name || item;
    navigate(`/pokemon/${name}`);
    setQuery('');
    setOpen(false);
    onSearch && onSearch(name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/pokedex?search=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  };

  const getId = (item) => {
    if (item.id) return item.id;
    if (item.url) {
      const parts = item.url.split('/').filter(Boolean);
      return parseInt(parts[parts.length - 1]);
    }
    return null;
  };

  return (
    <div className={`${styles.wrap} ${className}`} ref={wrapRef}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
        </svg>
        <input
          className={styles.input}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder={placeholder}
          autoComplete="off"
          aria-label="Search Pokémon"
          aria-expanded={open}
          aria-haspopup="listbox"
        />
        {query && (
          <button type="button" className={styles.clear} onClick={() => { setQuery(''); setSuggestions([]); setOpen(false); }} aria-label="Clear search">
            ✕
          </button>
        )}
        {loading && <div className={styles.spinner} />}
      </form>

      {open && suggestions.length > 0 && (
        <ul className={styles.dropdown} role="listbox" aria-label="Search suggestions">
          {suggestions.map((item, i) => {
            const id = getId(item);
            const name = item.name || item;
            return (
              <li
                key={i}
                className={styles.suggestion}
                role="option"
                onClick={() => handleSelect(item)}
                onKeyDown={e => e.key === 'Enter' && handleSelect(item)}
                tabIndex={0}
              >
                {id && (
                  <img
                    src={getPokemonArtwork(id)}
                    alt={name}
                    className={styles.suggestImg}
                    onError={e => e.target.style.display = 'none'}
                  />
                )}
                <div>
                  <span className={styles.suggestName}>{capitalizeFirst(name)}</span>
                  {id && <span className={styles.suggestId}>{formatPokemonId(id)}</span>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useDebounce } from './useDebounce';
import { getAllPokemonList } from '../services/api';

export function useSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allPokemon, setAllPokemon] = useState([]);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    getAllPokemonList().then(d => setAllPokemon(d.results)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!debouncedQuery.trim()) { setResults([]); return; }
    setLoading(true);
    const q = debouncedQuery.toLowerCase();
    const filtered = allPokemon.filter(p =>
      p.name.includes(q) || p.url.split('/').filter(Boolean).pop() === q
    ).slice(0, 8);
    setResults(filtered);
    setLoading(false);
  }, [debouncedQuery, allPokemon]);

  return { query, setQuery, results, loading };
}

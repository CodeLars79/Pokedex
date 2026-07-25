import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPokemonList, getPokemonByName, getTypes } from '../services/api';
import { getPokemonId, getPokemonArtwork } from '../utils/pokemonUtils';
import PokemonCard from '../components/ui/PokemonCard';
import SearchBar from '../components/ui/SearchBar';
import { PokemonGridSkeleton } from '../components/ui/LoadingSkeleton';
import ErrorMessage, { EmptyState } from '../components/ui/ErrorMessage';
import styles from './Pokedex.module.css';

const PER_PAGE = 24;
const GENERATIONS = [
  { label: 'All', value: '' },
  { label: 'Gen I', value: '1', range: [1, 151] },
  { label: 'Gen II', value: '2', range: [152, 251] },
  { label: 'Gen III', value: '3', range: [252, 386] },
  { label: 'Gen IV', value: '4', range: [387, 493] },
  { label: 'Gen V', value: '5', range: [494, 649] },
  { label: 'Gen VI', value: '6', range: [650, 721] },
  { label: 'Gen VII', value: '7', range: [722, 809] },
  { label: 'Gen VIII', value: '8', range: [810, 905] },
  { label: 'Gen IX', value: '9', range: [906, 1025] },
];

const SORT_OPTIONS = [
  { label: 'Number ↑', value: 'id-asc' },
  { label: 'Number ↓', value: 'id-desc' },
  { label: 'Name A–Z', value: 'name-asc' },
  { label: 'Name Z–A', value: 'name-desc' },
];

export default function Pokedex() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allPokemon, setAllPokemon] = useState([]);
  const [displayPokemon, setDisplayPokemon] = useState([]);
  const [detailedPokemon, setDetailedPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [view, setView] = useState('grid');
  const [types, setTypes] = useState([]);

  const search = searchParams.get('search') || '';
  const typeFilter = searchParams.get('type') || '';
  const genFilter = searchParams.get('gen') || '';
  const sort = searchParams.get('sort') || 'id-asc';

  const setParam = (key, val) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (val) next.set(key, val);
      else next.delete(key);
      return next;
    });
    setPage(0);
  };

  // Load all pokemon list
  useEffect(() => {
    setLoading(true);
    getPokemonList(2000, 0)
      .then(data => {
        setAllPokemon(data.results);
        setLoading(false);
      })
      .catch(e => { setError(e.message); setLoading(false); });

    getTypes().then(data => setTypes(data.results.filter(t => !['unknown','shadow'].includes(t.name)))).catch(() => {});
  }, []);

  // Filter + sort
  useEffect(() => {
    let filtered = allPokemon;

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(p => {
        const id = getPokemonId(p.url);
        return p.name.includes(q) || String(id).includes(q);
      });
    }

    if (genFilter) {
      const gen = GENERATIONS.find(g => g.value === genFilter);
      if (gen?.range) {
        filtered = filtered.filter(p => {
          const id = getPokemonId(p.url);
          return id >= gen.range[0] && id <= gen.range[1];
        });
      }
    }

    // Sort
    const [sortKey, sortDir] = sort.split('-');
    filtered = [...filtered].sort((a, b) => {
      if (sortKey === 'id') {
        const diff = getPokemonId(a.url) - getPokemonId(b.url);
        return sortDir === 'asc' ? diff : -diff;
      }
      const diff = a.name.localeCompare(b.name);
      return sortDir === 'asc' ? diff : -diff;
    });

    setDisplayPokemon(filtered);
    setPage(0);
    setDetailedPokemon([]);
  }, [allPokemon, search, genFilter, sort]);

  // Load details for current page
  useEffect(() => {
    const slice = displayPokemon.slice(0, (page + 1) * PER_PAGE);
    const toLoad = slice.filter(p => !detailedPokemon.find(d => d.name === p.name));
    if (!toLoad.length) return;

    setLoadingMore(true);
    Promise.all(toLoad.map(p => getPokemonByName(p.name)))
      .then(results => {
        let filtered = results;
        if (typeFilter) {
          filtered = results.filter(p =>
            p.types.some(t => t.type.name === typeFilter)
          );
        }
        setDetailedPokemon(prev => {
          const map = new Map(prev.map(p => [p.name, p]));
          results.forEach(p => map.set(p.name, p));
          return Array.from(map.values());
        });
        setLoadingMore(false);
      })
      .catch(() => setLoadingMore(false));
  }, [displayPokemon, page, typeFilter]);

  const visiblePokemon = (() => {
    const slice = displayPokemon.slice(0, (page + 1) * PER_PAGE);
    return slice
      .map(p => detailedPokemon.find(d => d.name === p.name))
      .filter(Boolean)
      .filter(p => !typeFilter || p.types.some(t => t.type.name === typeFilter));
  })();

  const totalFiltered = typeFilter
    ? detailedPokemon.filter(p => p.types.some(t => t.type.name === typeFilter)).length
    : displayPokemon.length;

  const hasMore = (page + 1) * PER_PAGE < displayPokemon.length;

  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Pokédex</h1>
            <p className={styles.count}>
              {loading ? 'Loading...' : `${totalFiltered.toLocaleString()} Pokémon`}
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <SearchBar
              placeholder="Search Pokémon..."
            />
          </div>
          <div className={styles.filters}>
            <select
              className={styles.select}
              value={typeFilter}
              onChange={e => setParam('type', e.target.value)}
              aria-label="Filter by type"
            >
              <option value="">All Types</option>
              {types.map(t => (
                <option key={t.name} value={t.name} style={{ textTransform: 'capitalize' }}>
                  {t.name.charAt(0).toUpperCase() + t.name.slice(1)}
                </option>
              ))}
            </select>

            <select
              className={styles.select}
              value={genFilter}
              onChange={e => setParam('gen', e.target.value)}
              aria-label="Filter by generation"
            >
              {GENERATIONS.map(g => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>

            <select
              className={styles.select}
              value={sort}
              onChange={e => setParam('sort', e.target.value)}
              aria-label="Sort by"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            <div className={styles.viewToggle}>
              <button
                className={`${styles.viewBtn} ${view === 'grid' ? styles.viewActive : ''}`}
                onClick={() => setView('grid')}
                aria-label="Grid view"
                title="Grid view"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" />
                </svg>
              </button>
              <button
                className={`${styles.viewBtn} ${view === 'list' ? styles.viewActive : ''}`}
                onClick={() => setView('list')}
                aria-label="List view"
                title="List view"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Grid / List */}
        {loading ? (
          <PokemonGridSkeleton count={PER_PAGE} />
        ) : visiblePokemon.length === 0 && !loadingMore ? (
          <EmptyState
            title="No Pokémon found"
            message="Try adjusting your search or filters."
            icon="🔍"
          />
        ) : (
          <>
            <div className={view === 'grid' ? styles.grid : styles.list}>
              {visiblePokemon.map(p => (
                <PokemonCard key={p.id} pokemon={p} view={view} />
              ))}
            </div>

            {loadingMore && (
              <div className={styles.loadingMore}>
                <div className={styles.spinner} />
                <span>Loading more...</span>
              </div>
            )}

            {!loadingMore && hasMore && (
              <div className={styles.loadMoreWrap}>
                <button
                  className={styles.loadMore}
                  onClick={() => setPage(p => p + 1)}
                >
                  Load More Pokémon
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

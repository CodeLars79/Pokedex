import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getPokemonById } from '../services/api';
import PokemonCard from '../components/ui/PokemonCard';
import { EmptyState } from '../components/ui/ErrorMessage';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import styles from './Favorites.module.css';

export default function Favorites() {
  const { favorites, toggleFavorite } = useApp();
  const [pokemonDetails, setPokemonDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    if (!favorites.length) { setPokemonDetails([]); return; }
    setLoading(true);
    Promise.all(favorites.map(f => getPokemonById(f.id)))
      .then(data => { setPokemonDetails(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [favorites]);

  const allTypes = [...new Set(pokemonDetails.flatMap(p => p.types.map(t => t.type.name)))].sort();

  let filtered = pokemonDetails;
  if (search) filtered = filtered.filter(p => p.name.includes(search.toLowerCase()));
  if (typeFilter) filtered = filtered.filter(p => p.types.some(t => t.type.name === typeFilter));

  filtered = [...filtered].sort((a, b) => {
    if (sort === 'newest') return favorites.findIndex(f => f.id === b.id) - favorites.findIndex(f => f.id === a.id);
    if (sort === 'oldest') return favorites.findIndex(f => f.id === a.id) - favorites.findIndex(f => f.id === b.id);
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'id') return a.id - b.id;
    return 0;
  });

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Favorites</h1>
            <p className={styles.count}>{favorites.length} saved Pokémon</p>
          </div>
          {favorites.length > 0 && (
            <button
              className={styles.clearAll}
              onClick={() => {
                if (window.confirm('Clear all favorites?')) {
                  favorites.forEach(f => toggleFavorite(f));
                }
              }}
            >
              Clear all
            </button>
          )}
        </div>

        {favorites.length === 0 ? (
          <EmptyState
            title="No favorites yet"
            message="Browse the Pokédex and click the ♥ button to save your favorites."
            icon="❤️"
          />
        ) : (
          <>
            <div className={styles.toolbar}>
              <input
                className={styles.search}
                placeholder="Search favorites..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <select className={styles.select} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                <option value="">All Types</option>
                {allTypes.map(t => (
                  <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                ))}
              </select>
              <select className={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name A–Z</option>
                <option value="id">Pokédex #</option>
              </select>
            </div>

            {loading ? (
              <div className={styles.center}><PokeballLoader /></div>
            ) : filtered.length === 0 ? (
              <EmptyState title="No results" message="Try adjusting your filters." />
            ) : (
              <div className={styles.grid}>
                {filtered.map(p => <PokemonCard key={p.id} pokemon={p} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

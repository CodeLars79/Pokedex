
import { useState, useEffect, useCallback } from 'react';
import styles from './Pokedex.module.css';
import { getPokemon, getPokemonByName, getTypes } from '../../services/api';
import { PokemonCard } from '../../components/PokemonCard/PokemonCard';
import { Pagination } from '../../components/Pagination/Pagination';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { capitalize } from '../../utils/helpers';

const PER_PAGE = 24;
const TOTAL = 1025;

const SORTS = [
  { value: 'id-asc', label: 'Number ↑' },
  { value: 'id-desc', label: 'Number ↓' },
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
  { value: 'height-desc', label: 'Height ↓' },
  { value: 'weight-desc', label: 'Weight ↓' },
];

export default function Pokedex() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('id-asc');
  const [typeFilter, setTypeFilter] = useState('');
  const [types, setTypes] = useState([]);

  const totalPages = Math.ceil(TOTAL / PER_PAGE);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const offset = (currentPage - 1) * PER_PAGE;
      const list = await getPokemon(PER_PAGE, offset);
      const details = await Promise.all(list.results.map(p => getPokemonByName(p.name)));
      let sorted = [...details];
      const [field, dir] = sort.split('-');
      sorted.sort((a, b) => {
        let va, vb;
        if (field === 'name') { va = a.name; vb = b.name; }
        else if (field === 'height') { va = a.height; vb = b.height; }
        else if (field === 'weight') { va = a.weight; vb = b.weight; }
        else { va = a.id; vb = b.id; }
        if (typeof va === 'string') return dir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
        return dir === 'asc' ? va - vb : vb - va;
      });
      if (typeFilter) {
        sorted = sorted.filter(p => p.types.some(t => t.type.name === typeFilter));
      }
      setPokemon(sorted);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [currentPage, sort, typeFilter]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    getTypes().then(d => setTypes(d.results.filter(t => !['unknown','shadow'].includes(t.name)))).catch(() => {});
  }, []);

  const handlePageChange = (p) => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Pokédex</h1>
            <p className={styles.subtitle}>Browse all {TOTAL.toLocaleString()} Pokémon</p>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.searchWrap}><SearchBar placeholder="Search…" /></div>
          <select className={styles.select} value={typeFilter} onChange={e => { setTypeFilter(e.target.value); setCurrentPage(1); }}>
            <option value="">All Types</option>
            {types.map(t => <option key={t.name} value={t.name}>{capitalize(t.name)}</option>)}
          </select>
          <select className={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <div className={styles.viewToggle}>
            <button className={`${styles.viewBtn} ${view === 'grid' ? styles.activeView : ''}`} onClick={() => setView('grid')} aria-label="Grid view">⊞</button>
            <button className={`${styles.viewBtn} ${view === 'list' ? styles.activeView : ''}`} onClick={() => setView('list')} aria-label="List view">☰</button>
          </div>
        </div>

        {loading && <LoadingSkeleton type="card" count={PER_PAGE} />}
        {error && <ErrorMessage message={error} onRetry={load} />}
        {!loading && !error && pokemon.length === 0 && <EmptyState title="No Pokémon found" description="Try adjusting your filters" icon="😕" />}
        {!loading && !error && pokemon.length > 0 && (
          <>
            <div className={view === 'grid' ? styles.grid : styles.list}>
              {pokemon.map(p => <PokemonCard key={p.id} pokemon={p} view={view} />)}
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </>
        )}
      </div>
    </div>
  );
}

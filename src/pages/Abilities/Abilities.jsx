
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Abilities.module.css';
import { getAbilities, getAbility } from '../../services/api';
import { capitalize } from '../../utils/helpers';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { Pagination } from '../../components/Pagination/Pagination';

const PER_PAGE = 30;
const TOTAL = 307;

export default function Abilities() {
  const [abilities, setAbilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const offset = (page - 1) * PER_PAGE;
        const list = await getAbilities(PER_PAGE, offset);
        const details = await Promise.all(list.results.map(a => getAbility(a.name).catch(() => null)));
        setAbilities(details.filter(Boolean));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [page]);

  const filtered = search
    ? abilities.filter(a => a.name.includes(search.toLowerCase()))
    : abilities;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Abilities</h1>
        <p className={styles.subtitle}>Discover all {TOTAL} Pokémon abilities</p>
        <input
          className={styles.search}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search abilities…"
        />
        {loading && <LoadingSkeleton count={PER_PAGE} />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <>
            <div className={styles.grid}>
              {filtered.map(a => {
                const effect = a.effect_entries?.find(e => e.language.name === 'en');
                const short = a.flavor_text_entries?.find(e => e.language.name === 'en');
                return (
                  <Link key={a.name} to={`/abilities/${a.name}`} className={styles.card}>
                    <h3 className={styles.abilityName}>{capitalize(a.name)}</h3>
                    <p className={styles.abilityDesc}>{short?.flavor_text || effect?.short_effect || 'No description available.'}</p>
                    <span className={styles.pokemonCount}>{a.pokemon?.length || 0} Pokémon</span>
                  </Link>
                );
              })}
            </div>
            {!search && <Pagination currentPage={page} totalPages={Math.ceil(TOTAL/PER_PAGE)} onPageChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />}
          </>
        )}
      </div>
    </div>
  );
}

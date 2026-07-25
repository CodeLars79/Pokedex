import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getAbilities, getAbility } from '../services/api';
import { capitalizeFirst, getPokemonArtwork, getPokemonId } from '../utils/pokemonUtils';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import ErrorMessage, { EmptyState } from '../components/ui/ErrorMessage';
import styles from './Abilities.module.css';

export function AbilitiesPage() {
  const [abilities, setAbilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const PER_PAGE = 60;

  useEffect(() => {
    getAbilities(300, 0)
      .then(data => { setAbilities(data.results); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, []);

  if (loading) return <div className={styles.center}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  const filtered = search
    ? abilities.filter(a => a.name.includes(search.toLowerCase()))
    : abilities;
  const displayed = filtered.slice(0, (page + 1) * PER_PAGE);

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Abilities</h1>
        <p className={styles.subtitle}>{abilities.length} abilities in total</p>
        <div className={styles.searchRow}>
          <input
            className={styles.search}
            placeholder="Search abilities..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
          />
        </div>
        {filtered.length === 0 ? (
          <EmptyState title="No abilities found" message="Try a different search." />
        ) : (
          <>
            <div className={styles.grid}>
              {displayed.map(a => (
                <Link key={a.name} to={`/abilities/${a.name}`} className={styles.card}>
                  <span className={styles.cardName}>{capitalizeFirst(a.name)}</span>
                  <span className={styles.arrow}>→</span>
                </Link>
              ))}
            </div>
            {displayed.length < filtered.length && (
              <div className={styles.loadMoreWrap}>
                <button className={styles.loadMore} onClick={() => setPage(p => p + 1)}>
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function AbilityDetailPage() {
  const { name } = useParams();
  const [ability, setAbility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getAbility(name)
      .then(data => { setAbility(data); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [name]);

  if (loading) return <div className={styles.center}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} />;

  const desc = ability.effect_entries?.find(e => e.language.name === 'en');
  const shortDesc = ability.flavor_text_entries?.find(e => e.language.name === 'en');
  const gen = ability.generation?.name?.replace('generation-', 'Generation ').toUpperCase();

  return (
    <div className={styles.page}>
      <div className="container">
        <Link to="/abilities" className={styles.back}>← All Abilities</Link>
        <div className={styles.abilityHeader}>
          <h1 className={styles.abilityName}>{capitalizeFirst(name)}</h1>
          {gen && <span className={styles.gen}>{gen}</span>}
        </div>

        {shortDesc && (
          <div className={styles.shortDesc}>
            <p>{shortDesc.flavor_text}</p>
          </div>
        )}

        {desc && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Effect</h2>
            <p className={styles.desc}>{desc.effect}</p>
          </div>
        )}

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Pokémon with {capitalizeFirst(name)} ({ability.pokemon?.length || 0})
          </h2>
          <div className={styles.pokemonGrid}>
            {ability.pokemon?.slice(0, 48).map(({ pokemon: p }) => {
              const id = p.url?.split('/').filter(Boolean).pop();
              return (
                <Link key={p.name} to={`/pokemon/${p.name}`} className={styles.miniCard}>
                  {id && <img src={getPokemonArtwork(id)} alt={p.name} className={styles.miniImg} onError={e=>e.target.style.opacity='0'} />}
                  <span>{capitalizeFirst(p.name)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getRegions, getRegion } from '../services/api';
import { capitalizeFirst, getPokemonArtwork } from '../utils/pokemonUtils';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import ErrorMessage from '../components/ui/ErrorMessage';
import styles from './Regions.module.css';

const REGION_INFO = {
  kanto: { gen: 'Generation I', desc: 'The original region, home to the first 151 Pokémon.', color: '#E3350D' },
  johto: { gen: 'Generation II', desc: 'A region west of Kanto, featuring 100 new Pokémon.', color: '#F08030' },
  hoenn: { gen: 'Generation III', desc: 'A tropical region surrounded by ocean.', color: '#78C850' },
  sinnoh: { gen: 'Generation IV', desc: 'A northern region with diverse terrain.', color: '#6890F0' },
  unova: { gen: 'Generation V', desc: 'A region inspired by New York City.', color: '#705898' },
  kalos: { gen: 'Generation VI', desc: 'A region inspired by France.', color: '#F85888' },
  alola: { gen: 'Generation VII', desc: 'A tropical archipelago inspired by Hawaii.', color: '#F8D030' },
  galar: { gen: 'Generation VIII', desc: 'A region inspired by Great Britain.', color: '#A8A878' },
  paldea: { gen: 'Generation IX', desc: 'An open-world region inspired by Spain.', color: '#A040A0' },
  hisui: { gen: 'Legends: Arceus', desc: 'The ancient Sinnoh region.', color: '#B8A038' },
};

export function RegionsPage() {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getRegions()
      .then(data => { setRegions(data.results); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, []);

  if (loading) return <div className={styles.center}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Regions</h1>
        <p className={styles.subtitle}>Explore the world of Pokémon</p>
        <div className={styles.grid}>
          {regions.map(r => {
            const info = REGION_INFO[r.name] || {};
            return (
              <Link
                key={r.name}
                to={`/regions/${r.name}`}
                className={styles.card}
                style={{ '--region-color': info.color || '#94A3B8' }}
              >
                <div className={styles.cardBg} />
                <div className={styles.cardContent}>
                  <h2 className={styles.regionName}>{capitalizeFirst(r.name)}</h2>
                  {info.gen && <span className={styles.regionGen}>{info.gen}</span>}
                  {info.desc && <p className={styles.regionDesc}>{info.desc}</p>}
                  <span className={styles.explore}>Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function RegionDetailPage() {
  const { name } = useParams();
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getRegion(name)
      .then(data => { setRegion(data); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [name]);

  if (loading) return <div className={styles.center}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} />;

  const info = REGION_INFO[name] || {};

  return (
    <div className={styles.page}>
      <div className={styles.regionHero} style={{ '--region-color': info.color || '#94A3B8' }}>
        <div className={styles.heroBg} />
        <div className="container">
          <Link to="/regions" className={styles.back}>← All Regions</Link>
          <h1 className={styles.heroTitle}>{capitalizeFirst(region.name)}</h1>
          {info.gen && <span className={styles.heroGen}>{info.gen}</span>}
          {info.desc && <p className={styles.heroDesc}>{info.desc}</p>}
        </div>
      </div>

      <div className="container">
        <div className={styles.sections}>
          {region.locations?.length > 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Locations ({region.locations.length})</h2>
              <div className={styles.locationGrid}>
                {region.locations.slice(0, 40).map(l => (
                  <div key={l.name} className={styles.location}>
                    {capitalizeFirst(l.name)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {region.pokedexes?.length > 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Pokédexes</h2>
              <div className={styles.dexList}>
                {region.pokedexes.map(d => (
                  <div key={d.name} className={styles.dex}>{capitalizeFirst(d.name)}</div>
                ))}
              </div>
            </div>
          )}

          {region.version_groups?.length > 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Games</h2>
              <div className={styles.gameList}>
                {region.version_groups.map(g => (
                  <span key={g.name} className={styles.game}>{capitalizeFirst(g.name)}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

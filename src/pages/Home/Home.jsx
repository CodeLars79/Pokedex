
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Home.module.css';
import { getPokemonById, getTypes } from '../../services/api';
import { getOfficialArtwork, capitalize, getTypeColor, getRandomInt, TOTAL_POKEMON, TYPE_COLORS } from '../../utils/helpers';
import { TypeBadge } from '../../components/TypeBadge/TypeBadge';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { useFavorites } from '../../hooks/useFavorites';
import { SearchBar } from '../../components/SearchBar/SearchBar';

const QUICK_LINKS = [
  { to: '/pokedex', icon: '📖', label: 'Pokédex', desc: 'Browse all Pokémon' },
  { to: '/types', icon: '🏷️', label: 'Types', desc: 'Explore type matchups' },
  { to: '/abilities', icon: '✨', label: 'Abilities', desc: 'Discover all abilities' },
  { to: '/regions', icon: '🗺️', label: 'Regions', desc: 'Journey through regions' },
  { to: '/compare', icon: '⚖️', label: 'Compare', desc: 'Compare two Pokémon' },
  { to: '/random', icon: '🎲', label: 'Random', desc: 'Discover something new' },
];

const POPULAR_TYPES = ['fire', 'water', 'grass', 'electric', 'psychic', 'dragon', 'ghost', 'fighting'];

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [potd, setPotd] = useState(null);
  const [types, setTypes] = useState([]);
  const { recentlyViewed } = useRecentlyViewed();
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    // Featured random pokemon
    getPokemonById(getRandomInt(1, 151)).then(setFeatured).catch(() => {});
    // Pokemon of the day - seeded by date
    const today = new Date();
    const seed = today.getDate() + today.getMonth() * 31;
    const potdId = (seed % 898) + 1;
    getPokemonById(potdId).then(setPotd).catch(() => {});
    // Types
    getTypes().then(d => setTypes(d.results.filter(t => !['unknown','shadow'].includes(t.name)))).catch(() => {});
  }, []);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} container`}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Your Complete Pokédex</p>
            <h1 className={styles.heroTitle}>Explore the World of Pokémon</h1>
            <p className={styles.heroDesc}>Discover detailed stats, evolutions, types, abilities and much more for every Pokémon ever created.</p>
            <div className={styles.heroSearch}>
              <SearchBar placeholder="Search any Pokémon by name or number…" />
            </div>
            <div className={styles.heroCtas}>
              <Link to="/pokedex" className={styles.ctaPrimary}>Browse Pokédex</Link>
              <Link to="/random" className={styles.ctaSecondary}>🎲 Random</Link>
            </div>
          </div>
          {featured && (
            <div className={styles.heroArtwork} style={{ '--type-color': getTypeColor(featured.types[0].type.name).bg }}>
              <div className={styles.heroCircle} />
              <img
                src={getOfficialArtwork(featured.id)}
                alt={capitalize(featured.name)}
                className={styles.heroImg}
              />
              <div className={styles.heroPokeName}>
                <span className={styles.heroPokeId}>#{String(featured.id).padStart(3,'0')}</span>
                <span className={styles.heroPokeName2}>{capitalize(featured.name)}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stats bar */}
      <div className={styles.statsBar}>
        <div className={`${styles.statsInner} container`}>
          <div className={styles.stat}><span className={styles.statNum}>1,025</span><span className={styles.statLabel}>Pokémon</span></div>
          <div className={styles.statDivider} />
          <div className={styles.stat}><span className={styles.statNum}>18</span><span className={styles.statLabel}>Types</span></div>
          <div className={styles.statDivider} />
          <div className={styles.stat}><span className={styles.statNum}>304</span><span className={styles.statLabel}>Abilities</span></div>
          <div className={styles.statDivider} />
          <div className={styles.stat}><span className={styles.statNum}>{favorites.length}</span><span className={styles.statLabel}>Your Favorites</span></div>
        </div>
      </div>

      {/* Quick links */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Explore</h2>
          <div className={styles.quickGrid}>
            {QUICK_LINKS.map(({ to, icon, label, desc }) => (
              <Link key={to} to={to} className={styles.quickCard}>
                <span className={styles.quickIcon}>{icon}</span>
                <strong className={styles.quickLabel}>{label}</strong>
                <span className={styles.quickDesc}>{desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pokémon of the Day */}
      {potd && (
        <section className={styles.potdSection}>
          <div className="container">
            <div className={styles.potd} style={{ '--type-color': getTypeColor(potd.types[0].type.name).bg, '--type-gradient': getTypeColor(potd.types[0].type.name).gradient }}>
              <div className={styles.potdBg} />
              <div className={styles.potdContent}>
                <div className={styles.potdBadge}>⭐ Pokémon of the Day</div>
                <h3 className={styles.potdName}>{capitalize(potd.name)}</h3>
                <p className={styles.potdId}>#{String(potd.id).padStart(3,'0')}</p>
                <div className={styles.potdTypes}>
                  {potd.types.map(t => <TypeBadge key={t.type.name} type={t.type.name} size="lg" />)}
                </div>
                <Link to={`/pokemon/${potd.name}`} className={styles.potdBtn}>View Details</Link>
              </div>
              <img
                src={getOfficialArtwork(potd.id)}
                alt={capitalize(potd.name)}
                className={styles.potdImg}
              />
            </div>
          </div>
        </section>
      )}

      {/* Popular Types */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Popular Types</h2>
          <div className={styles.typeGrid}>
            {POPULAR_TYPES.map(type => {
              const color = getTypeColor(type);
              return (
                <Link key={type} to={`/types/${type}`} className={styles.typeCard} style={{ background: color.gradient }}>
                  <span className={styles.typeName}>{capitalize(type)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className={styles.section}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Recently Viewed</h2>
            <div className={styles.recentGrid}>
              {recentlyViewed.slice(0, 6).map(p => (
                <Link key={p.id} to={`/pokemon/${p.name}`} className={styles.recentCard}>
                  <img src={getOfficialArtwork(p.id)} alt={capitalize(p.name)} width={64} height={64} />
                  <div>
                    <div className={styles.recentName}>{capitalize(p.name)}</div>
                    <div className={styles.recentTypes}>
                      {p.types?.map(t => <TypeBadge key={t} type={t} size="sm" />)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

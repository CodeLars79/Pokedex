import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPokemonById, getTypes } from '../services/api';
import { useApp } from '../context/AppContext';
import { getPokemonArtwork, capitalizeFirst, getTypeColor, formatPokemonId } from '../utils/pokemonUtils';
import SearchBar from '../components/ui/SearchBar';
import TypeBadge from '../components/ui/TypeBadge';
import PokemonCard from '../components/ui/PokemonCard';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import styles from './Home.module.css';

const QUICK_LINKS = [
  { to: '/pokedex', label: 'Pokédex', desc: 'Browse all Pokémon', icon: '📖', color: '#E3350D' },
  { to: '/types', label: 'Types', desc: 'Explore type matchups', icon: '⚡', color: '#F08030' },
  { to: '/abilities', label: 'Abilities', desc: 'Discover abilities', icon: '✨', color: '#7038F8' },
  { to: '/regions', label: 'Regions', desc: 'Explore regions', icon: '🗺️', color: '#78C850' },
  { to: '/compare', label: 'Compare', desc: 'Side-by-side stats', icon: '⚖️', color: '#6890F0' },
  { to: '/quiz', label: 'Quiz', desc: "Who's that Pokémon?", icon: '❓', color: '#F85888' },
];

const POPULAR_TYPES = ['fire', 'water', 'grass', 'electric', 'psychic', 'dragon', 'ghost', 'fighting'];

function RandomPokemon() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRandom = async () => {
    setLoading(true);
    try {
      const id = Math.floor(Math.random() * 898) + 1;
      const p = await getPokemonById(id);
      setPokemon(p);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchRandom(); }, []);

  if (loading) return <div className={styles.heroLoading}><PokeballLoader /></div>;
  if (!pokemon) return null;

  const primaryType = pokemon.types[0]?.type?.name;
  const typeColor = getTypeColor(primaryType);

  return (
    <div className={styles.heroPokemon} style={{ '--type-color': typeColor }}>
      <div className={styles.heroBg} />
      <div className={styles.heroContent}>
        <div className={styles.heroInfo}>
          <span className={styles.heroLabel}>Featured Pokémon</span>
          <p className={styles.heroId}>{formatPokemonId(pokemon.id)}</p>
          <h2 className={styles.heroName}>{capitalizeFirst(pokemon.name)}</h2>
          <div className={styles.heroTypes}>
            {pokemon.types.map((t, i) => (
              <TypeBadge key={i} type={t.type.name} size="lg" />
            ))}
          </div>
          <div className={styles.heroStats}>
            <div><span>Height</span><strong>{(pokemon.height / 10).toFixed(1)}m</strong></div>
            <div><span>Weight</span><strong>{(pokemon.weight / 10).toFixed(1)}kg</strong></div>
          </div>
          <div className={styles.heroActions}>
            <Link to={`/pokemon/${pokemon.name}`} className={styles.heroBtn}>
              View Details
            </Link>
            <button className={styles.heroRefresh} onClick={fetchRandom} aria-label="Get random Pokémon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Random
            </button>
          </div>
        </div>
        <div className={styles.heroImgWrap}>
          <img
            src={getPokemonArtwork(pokemon.id)}
            alt={pokemon.name}
            className={styles.heroImg}
          />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { favorites, recentlyViewed } = useApp();
  const [recentPokemon, setRecentPokemon] = useState([]);

  useEffect(() => {
    if (!recentlyViewed.length) return;
    Promise.all(
      recentlyViewed.slice(0, 6).map(p => getPokemonById(p.id))
    ).then(setRecentPokemon).catch(() => {});
  }, [recentlyViewed]);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <h1 className={styles.title}>
              <span className={styles.titleSmall}>Welcome to</span>
              <span className={styles.titleBig}>PokéDex</span>
            </h1>
            <p className={styles.subtitle}>
              Explore all 1000+ Pokémon with stats, evolutions, types, and more.
            </p>
            <div className={styles.heroSearch}>
              <SearchBar placeholder="Search by name or Pokédex number..." />
            </div>
            <div className={styles.heroMeta}>
              <span>🏆 {favorites.length} favorites saved</span>
              {recentlyViewed.length > 0 && <span>👁 {recentlyViewed.length} recently viewed</span>}
            </div>
          </div>
          <RandomPokemon />
        </div>
      </section>

      {/* Quick links */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Explore</h2>
          <div className={styles.quickGrid}>
            {QUICK_LINKS.map(({ to, label, desc, icon, color }) => (
              <Link key={to} to={to} className={styles.quickCard} style={{ '--card-color': color }}>
                <span className={styles.quickIcon}>{icon}</span>
                <div>
                  <strong>{label}</strong>
                  <p>{desc}</p>
                </div>
                <svg className={styles.quickArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular types */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Popular Types</h2>
            <Link to="/types" className={styles.seeAll}>See all →</Link>
          </div>
          <div className={styles.typeGrid}>
            {POPULAR_TYPES.map(type => (
              <Link
                key={type}
                to={`/types/${type}`}
                className={styles.typeCard}
                style={{ '--type-color': getTypeColor(type) }}
              >
                <div className={styles.typeBg} />
                <TypeBadge type={type} size="lg" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentPokemon.length > 0 && (
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Recently Viewed</h2>
              <Link to="/pokedex" className={styles.seeAll}>Browse all →</Link>
            </div>
            <div className={styles.recentGrid}>
              {recentPokemon.map(p => (
                <PokemonCard key={p.id} pokemon={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Favorites summary */}
      {favorites.length > 0 && (
        <section className={styles.section}>
          <div className="container">
            <div className={styles.favBanner}>
              <div>
                <h3>Your Favorites</h3>
                <p>You have {favorites.length} Pokémon saved</p>
              </div>
              <Link to="/favorites" className={styles.heroBtn}>View Favorites →</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getTypes, getType } from '../services/api';
import { getPokemonId, getTypeColor, capitalizeFirst, getPokemonArtwork } from '../utils/pokemonUtils';
import TypeBadge from '../components/ui/TypeBadge';
import PokemonCard from '../components/ui/PokemonCard';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import ErrorMessage from '../components/ui/ErrorMessage';
import styles from './Types.module.css';

export function TypesPage() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTypes()
      .then(data => {
        const filtered = data.results.filter(t => !['unknown', 'shadow'].includes(t.name));
        setTypes(filtered);
        setLoading(false);
      })
      .catch(e => { setError(e.message); setLoading(false); });
  }, []);

  if (loading) return <div className={styles.center}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Pokémon Types</h1>
        <p className={styles.subtitle}>Explore all {types.length} Pokémon types and their matchups</p>
        <div className={styles.grid}>
          {types.map(type => (
            <Link
              key={type.name}
              to={`/types/${type.name}`}
              className={styles.typeCard}
              style={{ '--type-color': getTypeColor(type.name) }}
            >
              <div className={styles.typeCardBg} />
              <TypeBadge type={type.name} size="lg" />
              <span className={styles.typeArrow}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TypeDetailPage() {
  const { name } = useParams();
  const [typeData, setTypeData] = useState(null);
  const [pokemonDetails, setPokemonDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setLoading(true);
    getType(name)
      .then(data => {
        setTypeData(data);
        setLoading(false);
      })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [name]);

  if (loading) return <div className={styles.center}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} />;

  const typeColor = getTypeColor(name);
  const pokemon = typeData.pokemon || [];
  const displayed = showAll ? pokemon : pokemon.slice(0, 24);
  const { double_damage_to, double_damage_from, half_damage_to, half_damage_from, no_damage_to, no_damage_from } = typeData.damage_relations;

  const RelationRow = ({ title, types, empty = 'None' }) => (
    <div className={styles.relation}>
      <h4 className={styles.relationTitle}>{title}</h4>
      {types.length > 0 ? (
        <div className={styles.relationTypes}>
          {types.map(t => (
            <Link key={t.name} to={`/types/${t.name}`}>
              <TypeBadge type={t.name} size="md" />
            </Link>
          ))}
        </div>
      ) : <span className={styles.none}>{empty}</span>}
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.typeHero} style={{ '--type-color': typeColor }}>
        <div className={styles.typeHeroBg} />
        <div className="container">
          <Link to="/types" className={styles.back}>← All Types</Link>
          <div className={styles.typeHeroContent}>
            <TypeBadge type={name} size="lg" />
            <h1 className={styles.typeTitle}>{capitalizeFirst(name)} Type</h1>
            <p className={styles.typeMeta}>{pokemon.length} Pokémon with this type</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.relations}>
          <h2 className={styles.sectionTitle}>Type Chart</h2>
          <div className={styles.relGrid}>
            <RelationRow title="Super effective against" types={double_damage_to} />
            <RelationRow title="Weak to" types={double_damage_from} />
            <RelationRow title="Not very effective against" types={half_damage_to} />
            <RelationRow title="Resistant to" types={half_damage_from} />
            <RelationRow title="No effect on" types={no_damage_to} />
            <RelationRow title="Immune to" types={no_damage_from} />
          </div>
        </div>

        <h2 className={styles.sectionTitle}>{capitalizeFirst(name)}-Type Pokémon</h2>
        <div className={styles.pokemonGrid}>
          {displayed.map(({ pokemon: p }) => {
            const id = getPokemonId(p.url);
            return (
              <Link key={p.name} to={`/pokemon/${p.name}`} className={styles.miniCard}>
                <img src={getPokemonArtwork(id)} alt={p.name} className={styles.miniImg} onError={e => e.target.style.opacity = '0'} />
                <div>
                  <span className={styles.miniId}>#{String(id).padStart(3,'0')}</span>
                  <span className={styles.miniName}>{capitalizeFirst(p.name)}</span>
                </div>
              </Link>
            );
          })}
        </div>
        {pokemon.length > 24 && (
          <div className={styles.showMore}>
            <button className={styles.showMoreBtn} onClick={() => setShowAll(s => !s)}>
              {showAll ? 'Show less' : `Show all ${pokemon.length} Pokémon`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

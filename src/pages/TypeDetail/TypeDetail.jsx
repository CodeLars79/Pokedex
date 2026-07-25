
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './TypeDetail.module.css';
import { getType, getPokemonByName } from '../../services/api';
import { getTypeColor, capitalize, getOfficialArtwork, extractIdFromUrl } from '../../utils/helpers';
import { TypeBadge } from '../../components/TypeBadge/TypeBadge';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';

export default function TypeDetail() {
  const { name } = useParams();
  const [typeData, setTypeData] = useState(null);
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const color = getTypeColor(name);

  useEffect(() => {
    async function load() {
      try {
        const data = await getType(name);
        setTypeData(data);
        const pokeList = data.pokemon.slice(0, 12);
        const details = await Promise.all(pokeList.map(p => getPokemonByName(p.pokemon.name).catch(() => null)));
        setPokemon(details.filter(Boolean));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [name]);

  if (loading) return <div className="container" style={{padding:'60px 0'}}><LoadingSkeleton count={4} /></div>;
  if (error) return <ErrorMessage message={error} />;

  const dr = typeData.damage_relations;

  return (
    <div className={styles.page}>
      <div className={styles.hero} style={{ background: color.gradient }}>
        <div className="container">
          <Link to="/types" className={styles.back}>← All Types</Link>
          <h1 className={styles.title}>{capitalize(name)} Type</h1>
          <p className={styles.count}>{typeData.pokemon.length} Pokémon</p>
        </div>
      </div>

      <div className={`${styles.content} container`}>
        <div className={styles.grid}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Offensive</h2>
            <div className={styles.section}>
              <h3>Strong Against (2×)</h3>
              <div className={styles.pills}>{dr.double_damage_to.map(t => <TypeBadge key={t.name} type={t.name} />)}{dr.double_damage_to.length === 0 && <span className={styles.none}>None</span>}</div>
            </div>
            <div className={styles.section}>
              <h3>Weak Against (½×)</h3>
              <div className={styles.pills}>{dr.half_damage_to.map(t => <TypeBadge key={t.name} type={t.name} />)}{dr.half_damage_to.length === 0 && <span className={styles.none}>None</span>}</div>
            </div>
            <div className={styles.section}>
              <h3>No Effect (0×)</h3>
              <div className={styles.pills}>{dr.no_damage_to.map(t => <TypeBadge key={t.name} type={t.name} />)}{dr.no_damage_to.length === 0 && <span className={styles.none}>None</span>}</div>
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Defensive</h2>
            <div className={styles.section}>
              <h3>Weak To (2×)</h3>
              <div className={styles.pills}>{dr.double_damage_from.map(t => <TypeBadge key={t.name} type={t.name} />)}{dr.double_damage_from.length === 0 && <span className={styles.none}>None</span>}</div>
            </div>
            <div className={styles.section}>
              <h3>Resistant To (½×)</h3>
              <div className={styles.pills}>{dr.half_damage_from.map(t => <TypeBadge key={t.name} type={t.name} />)}{dr.half_damage_from.length === 0 && <span className={styles.none}>None</span>}</div>
            </div>
            <div className={styles.section}>
              <h3>Immune To (0×)</h3>
              <div className={styles.pills}>{dr.no_damage_from.map(t => <TypeBadge key={t.name} type={t.name} />)}{dr.no_damage_from.length === 0 && <span className={styles.none}>None</span>}</div>
            </div>
          </section>
        </div>

        <section className={styles.pokemonSection}>
          <h2 className={styles.sectionTitle}>Pokémon with {capitalize(name)} Type</h2>
          <div className={styles.pokemonGrid}>
            {pokemon.map(p => (
              <Link key={p.id} to={`/pokemon/${p.name}`} className={styles.pokeCard}>
                <img src={getOfficialArtwork(p.id)} alt={capitalize(p.name)} width={80} height={80} />
                <span>{capitalize(p.name)}</span>
              </Link>
            ))}
          </div>
          {typeData.pokemon.length > 12 && (
            <p className={styles.more}>…and {typeData.pokemon.length - 12} more. <Link to="/pokedex">Browse all in Pokédex</Link></p>
          )}
        </section>
      </div>
    </div>
  );
}

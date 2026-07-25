
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './AbilityDetail.module.css';
import { getAbility, getPokemonByName } from '../../services/api';
import { capitalize, getOfficialArtwork, GENERATION_NAMES } from '../../utils/helpers';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';

export default function AbilityDetail() {
  const { name } = useParams();
  const [ability, setAbility] = useState(null);
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getAbility(name);
        setAbility(data);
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
  if (!ability) return null;

  const effect = ability.effect_entries?.find(e => e.language.name === 'en');
  const short = ability.flavor_text_entries?.find(e => e.language.name === 'en');

  return (
    <div className={styles.page}>
      <div className="container">
        <Link to="/abilities" className={styles.back}>← All Abilities</Link>
        <div className={styles.header}>
          <h1 className={styles.title}>{capitalize(ability.name)}</h1>
          <p className={styles.gen}>{GENERATION_NAMES[ability.generation?.name] || ability.generation?.name}</p>
        </div>
        {short && <div className={styles.descCard}><p>{short.flavor_text}</p></div>}
        {effect && (
          <div className={styles.effectCard}>
            <h3>Full Effect</h3>
            <p>{effect.effect}</p>
          </div>
        )}
        <h2 className={styles.sectionTitle}>Pokémon with {capitalize(ability.name)}</h2>
        <div className={styles.pokemonGrid}>
          {pokemon.map(p => (
            <Link key={p.id} to={`/pokemon/${p.name}`} className={styles.pokeCard}>
              <img src={getOfficialArtwork(p.id)} alt={capitalize(p.name)} width={72} height={72} />
              <span>{capitalize(p.name)}</span>
            </Link>
          ))}
        </div>
        {ability.pokemon.length > 12 && <p className={styles.more}>…and {ability.pokemon.length - 12} more Pokémon</p>}
      </div>
    </div>
  );
}

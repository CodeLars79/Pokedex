
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './RegionDetail.module.css';
import { getRegion, getPokedex, getPokemonByName } from '../../services/api';
import { capitalize, getOfficialArtwork } from '../../utils/helpers';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';

export default function RegionDetail() {
  const { name } = useParams();
  const [region, setRegion] = useState(null);
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getRegion(name);
        setRegion(data);
        if (data.main_generation?.name) {
          // Load first pokedex
          if (data.pokedexes?.[0]?.name) {
            const pdex = await getPokedex(data.pokedexes[0].name).catch(() => null);
            if (pdex) {
              const entries = pdex.pokemon_entries.slice(0, 18);
              const details = await Promise.all(entries.map(e => getPokemonByName(e.pokemon_species.name).catch(() => null)));
              setPokemon(details.filter(Boolean));
            }
          }
        }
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
  if (!region) return null;

  return (
    <div className={styles.page}>
      <div className="container">
        <Link to="/regions" className={styles.back}>← All Regions</Link>
        <div className={styles.header}>
          <h1 className={styles.title}>{capitalize(region.name)} Region</h1>
          <p className={styles.gen}>{capitalize(region.main_generation?.name?.replace(/-/g,' ') || '—')}</p>
        </div>
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <h3>Locations</h3>
            <ul className={styles.locationList}>
              {region.locations?.slice(0, 10).map(l => <li key={l.name}>{capitalize(l.name)}</li>)}
              {(region.locations?.length || 0) > 10 && <li>…and {region.locations.length - 10} more</li>}
            </ul>
          </div>
          <div className={styles.infoCard}>
            <h3>Pokédexes</h3>
            <ul className={styles.locationList}>
              {region.pokedexes?.map(p => <li key={p.name}>{capitalize(p.name)}</li>)}
            </ul>
          </div>
        </div>
        {pokemon.length > 0 && (
          <>
            <h2 className={styles.sectionTitle}>Pokémon in {capitalize(region.name)}</h2>
            <div className={styles.pokemonGrid}>
              {pokemon.map(p => (
                <Link key={p.id} to={`/pokemon/${p.name}`} className={styles.pokeCard}>
                  <img src={getOfficialArtwork(p.id)} alt={capitalize(p.name)} width={72} height={72} />
                  <span>{capitalize(p.name)}</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

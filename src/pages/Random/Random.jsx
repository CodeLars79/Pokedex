
import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import styles from './Random.module.css';
import { getPokemonById } from '../../services/api';
import { getOfficialArtwork, capitalize, getTypeColor, getRandomInt, TOTAL_POKEMON } from '../../utils/helpers';
import { TypeBadge } from '../../components/TypeBadge/TypeBadge';
import { FavoriteButton } from '../../components/FavoriteButton/FavoriteButton';
import { StatBar } from '../../components/StatBar/StatBar';

export default function Random() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  const getRandom = useCallback(async () => {
    setLoading(true);
    const id = getRandomInt(1, TOTAL_POKEMON);
    try {
      const p = await getPokemonById(id);
      setPokemon(p);
    } catch {}
    finally { setLoading(false); }
  }, []);

  const types = pokemon?.types?.map(t => t.type.name) || [];
  const primaryColor = types[0] ? getTypeColor(types[0]) : { bg: '#68A090', gradient: 'linear-gradient(135deg, #68A090, #96D9D6)' };
  const favPokemon = pokemon ? { id: pokemon.id, name: pokemon.name, types } : null;

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.center}>
          <h1 className={styles.title}>Random Pokémon</h1>
          <p className={styles.subtitle}>Discover a random Pokémon from the full Pokédex</p>
          <button className={styles.rollBtn} onClick={getRandom} disabled={loading}>
            {loading ? '…' : '🎲 Roll!'}
          </button>
        </div>

        {pokemon && !loading && (
          <div className={styles.card} style={{ '--type-color': primaryColor.bg, '--type-gradient': primaryColor.gradient }}>
            <div className={styles.cardBg} />
            <div className={styles.cardHeader}>
              <span className={styles.id}>#{String(pokemon.id).padStart(3,'0')}</span>
              {favPokemon && <FavoriteButton pokemon={favPokemon} size="lg" />}
            </div>
            <div className={styles.artworkWrap}>
              <div className={styles.circle} />
              <img src={getOfficialArtwork(pokemon.id)} alt={capitalize(pokemon.name)} className={styles.artwork} />
            </div>
            <h2 className={styles.pokeName}>{capitalize(pokemon.name)}</h2>
            <div className={styles.types}>
              {types.map(t => <TypeBadge key={t} type={t} size="lg" />)}
            </div>
            <div className={styles.meta}>
              <div className={styles.metaItem}><span>Height</span><strong>{(pokemon.height/10).toFixed(1)}m</strong></div>
              <div className={styles.metaItem}><span>Weight</span><strong>{(pokemon.weight/10).toFixed(1)}kg</strong></div>
              <div className={styles.metaItem}><span>Base XP</span><strong>{pokemon.base_experience ?? '—'}</strong></div>
            </div>
            <div className={styles.stats}>
              {pokemon.stats.map(s => <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} />)}
            </div>
            <Link to={`/pokemon/${pokemon.name}`} className={styles.detailBtn} style={{ background: primaryColor.bg }}>
              View Full Details →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

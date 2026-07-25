
import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './PokemonCard.module.css';
import { TypeBadge } from '../TypeBadge/TypeBadge';
import { FavoriteButton } from '../FavoriteButton/FavoriteButton';
import { getOfficialArtwork, formatPokemonId, capitalize, getTypeColor } from '../../utils/helpers';

export function PokemonCard({ pokemon, view = 'grid' }) {
  const [imgError, setImgError] = useState(false);
  const types = pokemon.types?.map(t => t.type.name) || [];
  const primaryType = types[0] || 'normal';
  const colors = getTypeColor(primaryType);
  const artwork = getOfficialArtwork(pokemon.id);

  const favPokemon = {
    id: pokemon.id,
    name: pokemon.name,
    types,
  };

  if (view === 'list') {
    return (
      <Link to={`/pokemon/${pokemon.name}`} className={styles.listCard}>
        <img
          src={imgError ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png` : artwork}
          alt={capitalize(pokemon.name)}
          className={styles.listImg}
          onError={() => setImgError(true)}
          loading="lazy"
          width={64}
          height={64}
        />
        <div className={styles.listInfo}>
          <span className={styles.listId}>{formatPokemonId(pokemon.id)}</span>
          <span className={styles.listName}>{capitalize(pokemon.name)}</span>
          <div className={styles.listTypes}>
            {types.map(t => <TypeBadge key={t} type={t} size="sm" />)}
          </div>
        </div>
        <div className={styles.listStats}>
          <span>H: {(pokemon.height / 10).toFixed(1)}m</span>
          <span>W: {(pokemon.weight / 10).toFixed(1)}kg</span>
        </div>
        <FavoriteButton pokemon={favPokemon} />
      </Link>
    );
  }

  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      className={styles.card}
      style={{ '--type-color': colors.bg, '--type-gradient': colors.gradient }}
      aria-label={`${capitalize(pokemon.name)}, #${pokemon.id}`}
    >
      <div className={styles.cardBg} />
      <div className={styles.topRow}>
        <span className={styles.id}>{formatPokemonId(pokemon.id)}</span>
        <FavoriteButton pokemon={favPokemon} size="sm" />
      </div>
      <div className={styles.imgWrap}>
        <img
          src={imgError ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png` : artwork}
          alt={capitalize(pokemon.name)}
          className={styles.img}
          onError={() => setImgError(true)}
          loading="lazy"
          width={140}
          height={140}
        />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{capitalize(pokemon.name)}</h3>
        <div className={styles.types}>
          {types.map(t => <TypeBadge key={t} type={t} size="sm" />)}
        </div>
        <div className={styles.meta}>
          <span>{(pokemon.height / 10).toFixed(1)}m</span>
          <span className={styles.dot}>·</span>
          <span>{(pokemon.weight / 10).toFixed(1)}kg</span>
        </div>
      </div>
    </Link>
  );
}

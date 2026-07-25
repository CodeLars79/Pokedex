import { Link } from 'react-router-dom';
import { useState } from 'react';
import { getPokemonArtwork, formatPokemonId, capitalizeFirst, getTypeColor } from '../../utils/pokemonUtils';
import TypeBadge from './TypeBadge';
import FavoriteButton from './FavoriteButton';
import styles from './PokemonCard.module.css';

export default function PokemonCard({ pokemon, view = 'grid' }) {
  const [imgError, setImgError] = useState(false);
  const { id, name, types } = pokemon;
  const primaryType = types?.[0]?.type?.name || types?.[0] || 'normal';
  const typeColor = getTypeColor(primaryType);
  const artwork = getPokemonArtwork(id);

  const pokemonData = {
    id,
    name,
    types: types?.map(t => ({ type: { name: t.type?.name || t } }) ) || [],
  };

  if (view === 'list') {
    return (
      <Link to={`/pokemon/${name}`} className={styles.listCard} style={{ '--type-color': typeColor }}>
        <img
          src={imgError ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png` : artwork}
          alt={name}
          className={styles.listImg}
          onError={() => setImgError(true)}
          loading="lazy"
        />
        <div className={styles.listInfo}>
          <span className={styles.listId}>{formatPokemonId(id)}</span>
          <span className={styles.listName}>{capitalizeFirst(name)}</span>
        </div>
        <div className={styles.listTypes}>
          {types?.map((t, i) => (
            <TypeBadge key={i} type={t.type?.name || t} size="sm" />
          ))}
        </div>
        <div className={styles.listActions}>
          <FavoriteButton pokemon={pokemonData} size="sm" />
        </div>
      </Link>
    );
  }

  return (
    <div className={styles.card} style={{ '--type-color': typeColor }}>
      <div className={styles.cardBg} />
      <div className={styles.topRow}>
        <span className={styles.id}>{formatPokemonId(id)}</span>
        <FavoriteButton pokemon={pokemonData} size="sm" />
      </div>
      <Link to={`/pokemon/${name}`} className={styles.artLink}>
        <div className={styles.artWrap}>
          <img
            src={imgError ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png` : artwork}
            alt={name}
            className={styles.art}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        </div>
      </Link>
      <div className={styles.body}>
        <h3 className={styles.name}>{capitalizeFirst(name)}</h3>
        <div className={styles.types}>
          {types?.map((t, i) => (
            <TypeBadge key={i} type={t.type?.name || t} size="sm" />
          ))}
        </div>
      </div>
      <Link to={`/pokemon/${name}`} className={styles.viewBtn}>
        View Details →
      </Link>
    </div>
  );
}

import styles from './FavoriteButton.module.css';
import { useFavorites } from '../../hooks/useFavorites';

export function FavoriteButton({ pokemon, size = 'md' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(pokemon.id);

  return (
    <button
      className={`${styles.btn} ${styles[size]} ${fav ? styles.active : ''}`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(pokemon); }}
      aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
      title={fav ? 'Remove from favorites' : 'Add to favorites'}
    >
      {fav ? '❤️' : '🤍'}
    </button>
  );
}
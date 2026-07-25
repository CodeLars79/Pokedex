import { useApp } from '../../context/AppContext';
import styles from './FavoriteButton.module.css';

export default function FavoriteButton({ pokemon, size = 'md' }) {
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(pokemon.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(pokemon);
  };

  return (
    <button
      className={`${styles.btn} ${styles[size]} ${fav ? styles.active : ''}`}
      onClick={handleClick}
      aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
      title={fav ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg viewBox="0 0 24 24" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  );
}

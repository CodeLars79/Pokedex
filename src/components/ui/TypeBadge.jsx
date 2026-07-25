import { getTypeColor, getTypeTextColor, capitalizeFirst } from '../../utils/pokemonUtils';
import styles from './TypeBadge.module.css';

export default function TypeBadge({ type, size = 'md', onClick }) {
  const bg = getTypeColor(type);
  const color = getTypeTextColor(type);

  return (
    <span
      className={`${styles.badge} ${styles[size]} ${onClick ? styles.clickable : ''}`}
      style={{ backgroundColor: bg, color }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {capitalizeFirst(type)}
    </span>
  );
}

import styles from './TypeBadge.module.css';
import { getTypeColor, capitalize } from '../../utils/helpers';

export function TypeBadge({ type, size = 'md', onClick }) {
  const colors = getTypeColor(type);
  return (
    <span
      className={`${styles.badge} ${styles[size]} ${onClick ? styles.clickable : ''}`}
      style={{ background: colors.bg, color: colors.text }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {capitalize(type)}
    </span>
  );
}
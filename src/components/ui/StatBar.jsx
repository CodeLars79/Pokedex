import { STAT_COLORS, STAT_LABELS } from '../../utils/pokemonUtils';
import styles from './StatBar.module.css';

const MAX_STAT = 255;

export default function StatBar({ name, value, animate = true }) {
  const color = STAT_COLORS[name] || '#94A3B8';
  const label = STAT_LABELS[name] || name;
  const pct = Math.min((value / MAX_STAT) * 100, 100);

  return (
    <div className={styles.stat}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      <div className={styles.track}>
        <div
          className={`${styles.bar} ${animate ? styles.animate : ''}`}
          style={{ '--pct': `${pct}%`, '--color': color }}
        />
      </div>
    </div>
  );
}

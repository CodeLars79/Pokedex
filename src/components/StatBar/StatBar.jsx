import { useEffect, useRef, useState } from 'react';
import styles from './StatBar.module.css';
import { STAT_COLORS, STAT_MAX, capitalize } from '../../utils/helpers';

export function StatBar({ name, value, animate = true }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  const pct = Math.min((value / STAT_MAX) * 100, 100);
  const info = STAT_COLORS[name] || { color: '#68A090', label: capitalize(name) };

  useEffect(() => {
    if (!animate) { setWidth(pct); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(pct); observer.disconnect(); }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [pct, animate]);

  return (
    <div className={styles.statRow} ref={ref}>
      <span className={styles.label}>{info.label}</span>
      <span className={styles.value}>{value}</span>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${width}%`, background: info.color, transition: 'width 0.8s ease' }}
        />
      </div>
    </div>
  );
}
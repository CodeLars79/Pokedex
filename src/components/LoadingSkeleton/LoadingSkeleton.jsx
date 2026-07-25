import styles from './LoadingSkeleton.module.css';

export function LoadingSkeleton({ type = 'card', count = 1 }) {
  const items = Array.from({ length: count }, (_, i) => i);
  if (type === 'card') {
    return (
      <div className={styles.cardGrid}>
        {items.map(i => (
          <div key={i} className={styles.card}>
            <div className={styles.image} />
            <div className={styles.line} style={{ width: '60%', marginBottom: 8 }} />
            <div className={styles.line} style={{ width: '40%' }} />
          </div>
        ))}
      </div>
    );
  }
  if (type === 'detail') {
    return (
      <div className={styles.detail}>
        <div className={styles.detailImg} />
        <div className={styles.detailInfo}>
          {items.map(i => <div key={i} className={styles.line} style={{ width: `${60 + i * 10}%`, marginBottom: 12 }} />)}
        </div>
      </div>
    );
  }
  return (
    <div>
      {items.map(i => <div key={i} className={styles.line} style={{ width: '100%', marginBottom: 8, height: 20 }} />)}
    </div>
  );
}
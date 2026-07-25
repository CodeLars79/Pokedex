import styles from './ErrorMessage.module.css';

export default function ErrorMessage({ message, onRetry, title = 'Something went wrong' }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>⚠️</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message || 'Failed to load data. Please try again.'}</p>
      {onRetry && (
        <button className={styles.btn} onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function NotFound({ what = 'Pokémon' }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.num}>404</div>
      <h3 className={styles.title}>{what} not found</h3>
      <p className={styles.message}>
        This {what.toLowerCase()} doesn't exist in the Pokédex.
      </p>
    </div>
  );
}

export function EmptyState({ title = 'No results', message, icon = '🔍' }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

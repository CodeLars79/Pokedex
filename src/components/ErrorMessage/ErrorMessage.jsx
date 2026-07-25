import styles from './ErrorMessage.module.css';

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.pokeball}>
        <span>✗</span>
      </div>
      <h3 className={styles.title}>Something went wrong</h3>
      <p className={styles.message}>{message || 'Failed to load data. Please try again.'}</p>
      {onRetry && (
        <button className={styles.retryBtn} onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
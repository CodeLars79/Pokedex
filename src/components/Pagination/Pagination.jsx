import styles from './Pagination.module.css';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const range = 2;
  let start = Math.max(1, currentPage - range);
  let end = Math.min(totalPages, currentPage + range);
  if (currentPage <= range + 1) end = Math.min(totalPages, range * 2 + 1);
  if (currentPage >= totalPages - range) start = Math.max(1, totalPages - range * 2);

  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className={styles.pagination} role="navigation" aria-label="Pagination">
      <button className={styles.btn} onClick={() => onPageChange(1)} disabled={currentPage === 1} aria-label="First page">«</button>
      <button className={styles.btn} onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page">‹</button>
      {start > 1 && <><span className={styles.ellipsis}>…</span></>}
      {pages.map(p => (
        <button
          key={p}
          className={`${styles.btn} ${p === currentPage ? styles.active : ''}`}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? 'page' : undefined}
        >{p}</button>
      ))}
      {end < totalPages && <span className={styles.ellipsis}>…</span>}
      <button className={styles.btn} onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next page">›</button>
      <button className={styles.btn} onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} aria-label="Last page">»</button>
    </div>
  );
}
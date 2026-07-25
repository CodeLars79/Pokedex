import styles from './LoadingSkeleton.module.css';

export function SkeletonBox({ width, height, radius, className = '' }) {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{ width, height, borderRadius: radius }}
    />
  );
}

export function PokemonCardSkeleton() {
  return (
    <div className={styles.card}>
      <SkeletonBox height="160px" radius="12px" />
      <div className={styles.cardBody}>
        <SkeletonBox width="40%" height="12px" radius="6px" />
        <SkeletonBox width="70%" height="20px" radius="6px" />
        <div className={styles.badges}>
          <SkeletonBox width="60px" height="22px" radius="999px" />
          <SkeletonBox width="60px" height="22px" radius="999px" />
        </div>
      </div>
    </div>
  );
}

export function PokemonGridSkeleton({ count = 12 }) {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }).map((_, i) => (
        <PokemonCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PokeballLoader() {
  return (
    <div className={styles.loaderWrap}>
      <div className={styles.pokeball}>
        <div className={styles.pokeballTop} />
        <div className={styles.pokeballDivider} />
        <div className={styles.pokeballBottom} />
        <div className={styles.pokeballButton} />
      </div>
      <p className={styles.loaderText}>Loading...</p>
    </div>
  );
}

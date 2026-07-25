
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.pokeballWrap}>
          <div className={styles.pokeball}>
            <div className={styles.pokeballTop} />
            <div className={styles.pokeballMid} />
            <div className={styles.pokeballBot} />
          </div>
        </div>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Page Not Found</h2>
        <p className={styles.desc}>This Pokémon (or page) doesn't exist. Try searching for a real one!</p>
        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>Go Home</Link>
          <Link to="/pokedex" className={styles.secondaryBtn}>Browse Pokédex</Link>
        </div>
      </div>
    </div>
  );
}

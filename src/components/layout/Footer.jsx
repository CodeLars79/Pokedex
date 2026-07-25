import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <div className={styles.pokeball}>
              <div className={styles.top} />
              <div className={styles.line} />
              <div className={styles.btn} />
            </div>
            <span className={styles.name}>PokéDex</span>
          </div>
          <p className={styles.desc}>
            A fan-made Pokédex powered by PokéAPI.
            Not affiliated with Nintendo or The Pokémon Company.
          </p>
        </div>
        <div className={styles.links}>
          <div className={styles.col}>
            <h4>Explore</h4>
            <Link to="/pokedex">Pokédex</Link>
            <Link to="/types">Types</Link>
            <Link to="/abilities">Abilities</Link>
            <Link to="/regions">Regions</Link>
          </div>
          <div className={styles.col}>
            <h4>Tools</h4>
            <Link to="/compare">Compare</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/random">Random</Link>
            <Link to="/quiz">Quiz</Link>
          </div>
          <div className={styles.col}>
            <h4>Data</h4>
            <a href="https://pokeapi.co" target="_blank" rel="noopener noreferrer">PokéAPI</a>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} PokéDex Fan Site · Powered by <a href="https://pokeapi.co" target="_blank" rel="noopener noreferrer">PokéAPI</a></p>
      </div>
    </footer>
  );
}

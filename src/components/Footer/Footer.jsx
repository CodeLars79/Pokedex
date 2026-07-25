
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import logo from '../../assets/logo.png';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logoLink}>
            <img src={logo} alt="Pokédex Logo" className={styles.logoImg} />
            <span className={styles.logoText}>Pokédex Explorer</span>
          </Link>
          <p className={styles.desc}>A fan-made Pokédex powered by the open-source PokéAPI. Not affiliated with Nintendo or Game Freak. Dedicated to Axel ❤️</p>
        </div>
        <div className={styles.links}>
          <div>
            <h4 className={styles.groupTitle}>Explore</h4>
            <ul>
              <li><Link to="/pokedex">Pokédex</Link></li>
              <li><Link to="/types">Types</Link></li>
              <li><Link to="/abilities">Abilities</Link></li>
              <li><Link to="/regions">Regions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.groupTitle}>Tools</h4>
            <ul>
              <li><Link to="/compare">Compare</Link></li>
              <li><Link to="/favorites">Favorites</Link></li>
              <li><Link to="/random">Random</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Pokédex Explorer · Data from <a href="https://pokeapi.co" target="_blank" rel="noopener noreferrer">PokéAPI</a> · Made by <a href="https://la-rs.com" target="_blank" rel="noopener noreferrer">la-rs</a></span>
      </div>
    </footer>
  );
}

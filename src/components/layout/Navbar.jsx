import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import SearchBar from '../ui/SearchBar';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/pokedex', label: 'Pokédex' },
  { to: '/types', label: 'Types' },
  { to: '/abilities', label: 'Abilities' },
  { to: '/regions', label: 'Regions' },
  { to: '/favorites', label: 'Favorites' },
];

export default function Navbar() {
  const { theme, toggleTheme, favorites } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} aria-label="Main navigation">
      <div className={`${styles.inner} container`}>
        {/* Logo */}
        <Link to="/" className={styles.logo} aria-label="Pokédex Home">
          <div className={styles.pokeball}>
            <div className={styles.pokeballTop} />
            <div className={styles.pokeballLine} />
            <div className={styles.pokeballBtn} />
          </div>
          <span className={styles.logoText}>PokéDex</span>
        </Link>

        {/* Desktop Links */}
        <ul className={styles.links} role="list">
          {NAV_LINKS.map(({ to, label, exact }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={exact}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
              >
                {label}
                {label === 'Favorites' && favorites.length > 0 && (
                  <span className={styles.badge}>{favorites.length}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Search + Controls */}
        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <SearchBar placeholder="Search..." />
          </div>
          <Link to="/compare" className={styles.iconBtn} title="Compare Pokémon" aria-label="Compare Pokémon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </Link>
          <button onClick={toggleTheme} className={styles.iconBtn} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title="Toggle theme">
            {theme === 'light' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            )}
          </button>
          <button
            className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-label="Mobile navigation">
          <SearchBar className={styles.mobileSearch} />
          <ul role="list">
            {NAV_LINKS.map(({ to, label, exact }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={exact}
                  className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`}
                >
                  {label}
                  {label === 'Favorites' && favorites.length > 0 && (
                    <span className={styles.badge}>{favorites.length}</span>
                  )}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/compare" className={`${styles.mobileLink}`}>Compare</NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../hooks/useFavorites';
import { SearchBar } from '../SearchBar/SearchBar';
import logo from '../../assets/logo.png';

const NAV_LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/pokedex', label: 'Pokédex' },
  { to: '/types', label: 'Types' },
  { to: '/abilities', label: 'Abilities' },
  { to: '/regions', label: 'Regions' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/compare', label: 'Compare' },
  { to: '/random', label: '🎲 Random' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') { closeMenu(); setSearchOpen(false); } };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
        <nav className={`${styles.nav} container`} aria-label="Main navigation">

          {/* Logo */}
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <img src={logo} alt="Pokédex Logo" className={styles.logoImg} />
            <span className={styles.logoText}>Pokédex</span>
          </Link>

          {/* Desktop nav links */}
          <ul className={styles.desktopLinks} role="list">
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

          {/* Actions: search, theme, burger */}
          <div className={styles.actions}>
            {searchOpen ? (
              <div className={styles.searchExpanded}>
                <SearchBar onClose={() => setSearchOpen(false)} />
              </div>
            ) : (
              <button className={styles.iconBtn} onClick={() => setSearchOpen(true)} aria-label="Open search">🔍</button>
            )}
            <button
              className={styles.iconBtn}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button
              className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
              onClick={() => setMenuOpen(m => !m)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer + backdrop — outside header so z-index stacks cleanly */}
      <div
        className={`${styles.backdrop} ${menuOpen ? styles.backdropVisible : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
      >
        {/* Search inside drawer on mobile */}
        <div className={styles.drawerSearch}>
          <SearchBar onClose={closeMenu} />
        </div>

        <ul className={styles.drawerLinks} role="list">
          {NAV_LINKS.map(({ to, label, exact }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={exact}
                className={({ isActive }) => `${styles.drawerLink} ${isActive ? styles.active : ''}`}
                onClick={closeMenu}
              >
                {label}
                {label === 'Favorites' && favorites.length > 0 && (
                  <span className={styles.badge}>{favorites.length}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.drawerFooter}>
          <button className={styles.themeToggle} onClick={() => { toggleTheme(); closeMenu(); }}>
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
        </div>
      </div>
    </>
  );
}

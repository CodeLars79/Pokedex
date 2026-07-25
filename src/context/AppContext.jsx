import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('pokedex-theme') || 'light');
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pokedex-favorites') || '[]'); } catch { return []; }
  });
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pokedex-recent') || '[]'); } catch { return []; }
  });
  const [compareList, setCompareList] = useState([]);
  const [team, setTeam] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pokedex-team') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pokedex-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('pokedex-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('pokedex-recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('pokedex-team', JSON.stringify(team));
  }, [team]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  const toggleFavorite = useCallback((pokemon) => {
    setFavorites(prev => {
      const exists = prev.find(p => p.id === pokemon.id);
      if (exists) return prev.filter(p => p.id !== pokemon.id);
      return [...prev, { id: pokemon.id, name: pokemon.name, types: pokemon.types }];
    });
  }, []);

  const isFavorite = useCallback((id) => favorites.some(p => p.id === id), [favorites]);

  const addRecentlyViewed = useCallback((pokemon) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== pokemon.id);
      return [{ id: pokemon.id, name: pokemon.name, types: pokemon.types }, ...filtered].slice(0, 12);
    });
  }, []);

  const addToCompare = useCallback((pokemon) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === pokemon.id)) return prev;
      if (prev.length >= 2) return [prev[1], pokemon];
      return [...prev, pokemon];
    });
  }, []);

  const removeFromCompare = useCallback((id) => {
    setCompareList(prev => prev.filter(p => p.id !== id));
  }, []);

  const addToTeam = useCallback((pokemon) => {
    setTeam(prev => {
      if (prev.find(p => p.id === pokemon.id)) return prev;
      if (prev.length >= 6) return prev;
      return [...prev, { id: pokemon.id, name: pokemon.name, types: pokemon.types }];
    });
  }, []);

  const removeFromTeam = useCallback((id) => {
    setTeam(prev => prev.filter(p => p.id !== id));
  }, []);

  const isInTeam = useCallback((id) => team.some(p => p.id === id), [team]);

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      favorites, toggleFavorite, isFavorite,
      recentlyViewed, addRecentlyViewed,
      compareList, addToCompare, removeFromCompare,
      team, addToTeam, removeFromTeam, isInTeam,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

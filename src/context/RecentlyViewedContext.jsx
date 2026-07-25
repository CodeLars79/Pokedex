import { createContext, useContext, useState, useEffect } from 'react';

const RecentlyViewedContext = createContext();

export function RecentlyViewedProvider({ children }) {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try { return JSON.parse(localStorage.getItem('poke-recent')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('poke-recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addRecentlyViewed = (pokemon) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== pokemon.id);
      return [pokemon, ...filtered].slice(0, 10);
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() { return useContext(RecentlyViewedContext); }

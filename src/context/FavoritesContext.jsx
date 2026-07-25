import { createContext, useState, useEffect } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('poke-favorites')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('poke-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (pokemon) => {
    setFavorites(prev => prev.find(p => p.id === pokemon.id) ? prev : [...prev, pokemon]);
  };

  const removeFavorite = (id) => {
    setFavorites(prev => prev.filter(p => p.id !== id));
  };

  const isFavorite = (id) => favorites.some(p => p.id === id);
  const toggleFavorite = (pokemon) => isFavorite(pokemon.id) ? removeFavorite(pokemon.id) : addFavorite(pokemon);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext(null);

/**
 * FavoritesProvider — manages user's favorite animals.
 * Stored in localStorage since there's no user account system for regular users.
 */
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('animaldex_favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Persist favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('animaldex_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Toggle a favorite — add if not present, remove if present
  const toggleFavorite = (animalId) => {
    setFavorites((prev) =>
      prev.includes(animalId)
        ? prev.filter((id) => id !== animalId)
        : [...prev, animalId]
    );
  };

  // Check if an animal is favorited
  const isFavorite = (animalId) => favorites.includes(animalId);

  // Get total favorites count
  const favoritesCount = favorites.length;

  const value = {
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider');
  return context;
}

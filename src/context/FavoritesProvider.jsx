import { useEffect, useState } from "react";
import FavoritesContext from "./FavoritesContext";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("movie-explorer-favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("movie-explorer-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (movie) => {
    setFavorites((current) =>
      current.some((item) => item.id === movie.id)
        ? current
        : [...current, movie],
    );
  };

  const removeFavorite = (movieId) => {
    setFavorites((current) => current.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId) =>
    favorites.some((movie) => movie.id === movieId);

  const toggleFavorite = (movie) => {
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

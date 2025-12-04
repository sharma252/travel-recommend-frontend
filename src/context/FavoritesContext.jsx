import { createContext, useState, useContext, useEffect } from "react";
import apiService from "../services/apiService";
import { useAuth } from "./AuthContext";

// Create Favorites Context
const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
    } else {
      setFavorites([]);
      setFavoriteIds([]);
    }
  }, [isAuthenticated]);

  // Load favorites from API
  const loadFavorites = async () => {
    try {
      const data = await apiService.getFavorites();
      setFavorites(data);
      setFavoriteIds(data.map((f) => f.id));
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  };

  const addFavorite = async (destinationId) => {
    try {
      await apiService.addFavorite(destinationId);
      await loadFavorites();
    } catch (error) {
      console.error("Error adding favorite:", error);
      throw error;
    }
  };

  const removeFavorite = async (destinationId) => {
    try {
      await apiService.removeFavorite(destinationId);
      setFavorites(favorites.filter((f) => f.id !== destinationId));
      setFavoriteIds(favoriteIds.filter((id) => id !== destinationId));
    } catch (error) {
      console.error("Error removing favorite:", error);
      throw error;
    }
  };

  const isFavorite = (destinationId) => {
    return favoriteIds.includes(destinationId);
  };

  const value = {
    favorites,
    favoriteIds,
    addFavorite,
    removeFavorite,
    isFavorite,
    refreshFavorites: loadFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

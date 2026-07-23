import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = async (recipeId) => {
    const isFavorited = favorites.includes(recipeId);
    
    try {
      // Update backend if authenticated
      const token = localStorage.getItem('token');
      if (token) {
        if (isFavorited) {
          await api.delete(`/recipes/${recipeId}/favorite/`);
        } else {
          await api.post(`/recipes/${recipeId}/favorite/`);
        }
      }
      
      // Update local state
      setFavorites(prev => 
        isFavorited 
          ? prev.filter(id => id !== recipeId)
          : [...prev, recipeId]
      );
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
  };

  return { favorites, toggleFavorite, loading };
};
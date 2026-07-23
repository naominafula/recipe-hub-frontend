import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

export const useRecipes = (initialFilters = {}) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecipes = async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (filters.category && filters.category !== 'all') {
        params.append('category', filters.category);
      }
      if (filters.search) {
        params.append('search', filters.search);
      }
      
      const response = await api.get(`/recipes/?${params.toString()}`);
      setRecipes(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch recipes');
      console.error('Error fetching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes(initialFilters);
  }, []);

  return { recipes, loading, error, fetchRecipes };
};
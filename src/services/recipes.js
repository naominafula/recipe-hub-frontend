import { api } from './api';

export const recipeService = {
  getRecipes: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/recipes?${params}`);
  },
  
  getRecipeById: async (id) => {
    return api.get(`/recipes/${id}`);
  },
  
  createRecipe: async (recipeData) => {
    return api.post('/recipes', recipeData);
  },
};
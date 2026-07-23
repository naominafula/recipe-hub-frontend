import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';
import RecipeList from '../components/recipes/RecipeList.jsx';
import { useRecipes } from '../hooks/useRecipes';
import { useFavorites } from '../hooks/useFavorites';
import api from '../api/axiosConfig';

const Favorites = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const { favorites, toggleFavorite } = useFavorites();
  const { loading } = useRecipes();

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await api.get('/favorites/');
          setFavoriteRecipes(response.data);
        } else {
          // For demo, filter from all recipes
          const allRecipes = await api.get('/recipes/');
          const favs = allRecipes.data.filter(r => favorites.includes(r.id));
          setFavoriteRecipes(favs);
        }
      } catch (err) {
        console.error('Error fetching favorites:', err);
      }
    };
    fetchFavorites();
  }, [favorites]);

  const handleSearch = (query) => {
    // Filter favorites by search
    if (query) {
      setFavoriteRecipes(prev => 
        prev.filter(r => r.title.toLowerCase().includes(query.toLowerCase()))
      );
    } else {
      // Re-fetch favorites
      fetchFavorites();
    }
  };

  return (
    <>
      <Navbar onSearch={handleSearch} />
      
      <main className="main-container">
        <h1>❤️ Your Favorite Recipes</h1>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          {favoriteRecipes.length} recipes saved
        </p>
        
        <RecipeList 
          recipes={favoriteRecipes}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </main>
      
      <Footer />
    </>
  );
};

export default Favorites;
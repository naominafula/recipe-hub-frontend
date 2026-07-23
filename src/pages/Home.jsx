import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';
import CategoryList from '../components/categories/CategoryList.jsx';
import RecipeList from '../components/recipes/RecipeList.jsx';
import { useRecipes } from '../hooks/useRecipes';
import { useFavorites } from '../hooks/useFavorites';
import api from '../api/axiosConfig';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  
  const { recipes, loading, fetchRecipes } = useRecipes();
  const { favorites, toggleFavorite } = useFavorites();

  // Load categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories/');
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch recipes when filters change
  useEffect(() => {
    const filters = {};
    if (selectedCategory !== 'all') filters.category = selectedCategory;
    if (searchQuery) filters.search = searchQuery;
    fetchRecipes(filters);
  }, [selectedCategory, searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  if (loading) {
    return (
      <>
        <Navbar onSearch={handleSearch} />
        <div className="loader">Loading recipes...</div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar onSearch={handleSearch} />
      
      <main className="main-container">
        {/* Hero Section */}
        <section className="hero">
          <h1>🍽️ Discover Amazing Recipes</h1>
          <p>Find, cook and share delicious recipes from around the world</p>
        </section>

        {/* Categories */}
        <section>
          <h2 className="section-title">📂 Categories</h2>
          <CategoryList 
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
        </section>

        {/* Recipes */}
        <section style={{ marginTop: '2rem' }}>
          <h2 className="section-title">
            {selectedCategory === 'all' ? 'All Recipes' : `${selectedCategory} Recipes`}
          </h2>
          <RecipeList 
            recipes={recipes}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
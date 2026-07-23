import React from 'react';
import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes, favorites, onToggleFavorite }) => {
  if (!recipes || recipes.length === 0) {
    return (
      <div className="empty-state">
        <h3>🍳 No recipes found</h3>
        <p>Try adjusting your search or category filter</p>
      </div>
    );
  }

  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorite={favorites?.includes(recipe.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default RecipeList;

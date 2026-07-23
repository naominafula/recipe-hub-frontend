import React from 'react';

const CategoryCard = ({ category, isActive, onSelect }) => {
  const { id, name, description, recipe_count } = category;

  return (
    <div 
      className={`category-card ${isActive ? 'active' : ''}`}
      onClick={() => onSelect(id)}
    >
      <div className="category-icon">📂</div>
      <h4>{name || 'Uncategorized'}</h4>
      <p>{description?.substring(0, 40) || 'No description'}</p>
      <span className="recipe-count">{recipe_count || 0} recipes</span>
    </div>
  );
};

export default CategoryCard;
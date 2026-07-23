import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite }) => {
  const { id, title, image, description, cooking_time, category_name } = recipe;

  // Function to get the correct image URL
  const getImageUrl = () => {
    if (!image) {
      // No image - use placeholder
      return `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(title || 'Recipe')}`;
    }
    
    // If it's already a full URL (starts with http)
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }
    
    // If it's a Django media path (starts with /media/ or /uploads/)
    if (image.startsWith('/media/') || image.startsWith('/uploads/')) {
      // Use the Django backend URL
      return `http://localhost:8000${image}`;
    }
    
    // If it's just a filename, assume it's in media folder
    if (!image.startsWith('/')) {
      return `http://localhost:8000/media/${image}`;
    }
    
    // Fallback - return the image as is
    return image;
  };

  return (
    <div className="recipe-card">
      <div className="image-wrapper">
        <img 
          src={getImageUrl()}
          alt={title || 'Recipe'}
          onError={(e) => {
            // If image fails to load, use a fallback
            e.target.src = `https://via.placeholder.com/400x300/cccccc/666666?text=No+Image`;
          }}
        />
        <button 
          className="favorite-btn"
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(id);
          }}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="recipe-content">
        <h3>
          <Link to={`/recipes/${id}`}>{title || 'Untitled Recipe'}</Link>
        </h3>
        <p>{description?.substring(0, 120) || 'No description available'}...</p>
        <div className="recipe-meta">
          <span>⏱️ {cooking_time || 'N/A'} min</span>
          <span>📁 {category_name || 'Uncategorized'}</span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
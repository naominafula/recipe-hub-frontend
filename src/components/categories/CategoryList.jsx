import React from 'react';
import CategoryCard from './CategoryCard';

const CategoryList = ({ categories, selectedCategory, onSelectCategory }) => {
  const allCategory = { id: 'all', name: 'All', description: 'View all recipes' };
  
  return (
    <div className="category-list">
      <CategoryCard
        category={allCategory}
        isActive={selectedCategory === 'all'}
        onSelect={() => onSelectCategory('all')}
      />
      {categories?.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          isActive={selectedCategory === category.id}
          onSelect={onSelectCategory}
        />
      ))}
    </div>
  );
};

export default CategoryList;
import React from 'react';
import '../styles/CategoryTabs.css';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="category-tabs">
      <button
        className={`category-tab ${activeCategory === '' ? 'active' : ''}`}
        onClick={() => onCategoryChange('')}
      >
        All Products
      </button>
      {categories.map((category) => (
        <button
          key={category}
          className={`category-tab ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;

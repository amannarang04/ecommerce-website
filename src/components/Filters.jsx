import React, { useState } from 'react';
import { FiFilter, FiX } from 'react-icons/fi';
import { getPriceRanges } from '../utils/helpers';
import '../styles/Filters.css';

const Filters = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange,
  selectedPriceRange,
  onPriceRangeChange,
  onClose
}) => {
  const priceRanges = getPriceRanges();
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  return (
    <>
      <button 
        className="filters-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FiFilter /> Filters
      </button>
      
      <div className={`filters-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="filters-header">
          <h3>Filters</h3>
          <button onClick={handleClose} className="filters-close">
            <FiX />
          </button>
        </div>

        {/* Categories Filter */}
        <div className="filter-section">
          <h4>Categories</h4>
          <div className="filter-options">
            <label className="filter-option">
              <input
                type="radio"
                name="category"
                value=""
                checked={selectedCategory === ''}
                onChange={(e) => onCategoryChange(e.target.value)}
              />
              <span>All Products</span>
            </label>
            {categories.map((category) => (
              <label key={category} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={(e) => onCategoryChange(e.target.value)}
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="filter-section">
          <h4>Price Range</h4>
          <div className="filter-options">
            <label className="filter-option">
              <input
                type="radio"
                name="price"
                value=""
                checked={selectedPriceRange === ''}
                onChange={(e) => onPriceRangeChange(e.target.value)}
              />
              <span>All Prices</span>
            </label>
            {priceRanges.map((range, idx) => (
              <label key={idx} className="filter-option">
                <input
                  type="radio"
                  name="price"
                  value={idx}
                  checked={selectedPriceRange === idx.toString()}
                  onChange={(e) => onPriceRangeChange(e.target.value)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="filters-overlay" onClick={handleClose}></div>
      )}
    </>
  );
};

export default Filters;

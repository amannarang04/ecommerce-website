import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import ProductGrid from '../components/ProductGrid';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';
import SortDropdown from '../components/SortDropdown';
import CategoryTabs from '../components/CategoryTabs';
import RatingFilter from '../components/RatingFilter';
import {
  filterProductsBySearch,
  filterProductsByPrice,
  sortProducts,
  getPriceRanges,
} from '../utils/helpers';
import '../styles/Products.css';

const Products = () => {
  const { products, categories, loading } = useProducts();
  const { cartTotal } = useCart();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [sortBy, setSortBy] = useState('');

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Filter by search
    if (searchTerm) {
      result = filterProductsBySearch(result, searchTerm);
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by price
    if (selectedPriceRange !== '') {
      const priceRanges = getPriceRanges();
      const range = priceRanges[selectedPriceRange];
      result = filterProductsByPrice(result, range.min, range.max);
    }

    // Filter by rating
    if (selectedRating) {
      const minRating = parseFloat(selectedRating);
      result = result.filter((p) => (p.rating?.rate || 0) >= minRating);
    }

    // Sort
    if (sortBy) {
      result = sortProducts(result, sortBy);
    }

    setFilteredProducts(result);
  }, [products, searchTerm, selectedCategory, selectedPriceRange, selectedRating, sortBy]);

  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  const handlePriceRangeChange = useCallback((range) => {
    setSelectedPriceRange(range);
  }, []);

  const handleRatingChange = useCallback((rating) => {
    setSelectedRating(rating);
  }, []);

  const handleSortChange = useCallback((sort) => {
    setSortBy(sort);
  }, []);

  const handleFiltersClose = () => {
    // Sidebar will close on mobile after selection
  };

  const showFreeShippingAlert = cartTotal > 0 && cartTotal < 100;

  return (
    <div className="products-page">
      {/* Free Shipping Alert */}
      {showFreeShippingAlert && (
        <motion.div
          className="free-shipping-alert"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <p>
            🎉 Add ${(100 - cartTotal).toFixed(2)} more to get FREE SHIPPING!
          </p>
        </motion.div>
      )}

      <div className="container">
        <h1>Our Products</h1>

        {/* Category Tabs */}
        <CategoryTabs
          categories={categories}
          activeCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />

        <div className="products-wrapper">
          {/* Filters Sidebar */}
          <aside className="products-sidebar">
            <Filters
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              selectedPriceRange={selectedPriceRange}
              onPriceRangeChange={handlePriceRangeChange}
              onClose={handleFiltersClose}
            />
            
            <div className="rating-filter-wrapper">
              <RatingFilter
                selectedRating={selectedRating}
                onRatingChange={handleRatingChange}
              />
            </div>
          </aside>

          {/* Main Content */}
          <section className="products-main">
            {/* Search and Sort */}
            <div className="products-toolbar">
              <SearchBar onSearch={handleSearch} />
              <SortDropdown value={sortBy} onChange={handleSortChange} />
            </div>

            {/* Product Results */}
            <div className="products-results">
              <p className="results-count">
                {filteredProducts.length} products found
              </p>
              <ProductGrid products={filteredProducts} loading={loading} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Products;

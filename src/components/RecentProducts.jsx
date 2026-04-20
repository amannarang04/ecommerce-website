import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import '../styles/RecentProducts.css';

const RecentProducts = ({ products }) => {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="recent-products">
      <div className="container">
        <div className="recent-header">
          <h2>Recently Viewed</h2>
          <Link to="/products" className="view-all-link">
            View All →
          </Link>
        </div>
        <div className="recent-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProducts;

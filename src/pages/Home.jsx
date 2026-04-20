import React, { useEffect, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import ProductGrid from '../components/ProductGrid';
import RecentProducts from '../components/RecentProducts';
import '../styles/Home.css';

const Home = () => {
  const { products, loading } = useProducts();
  const { recentProducts } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      // Get top 8 products with highest ratings
      const sorted = [...products]
        .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        .slice(0, 8);
      setFeaturedProducts(sorted);
    }
  }, [products]);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to ShopHub</h1>
          <p>Discover amazing products at great prices</p>
          <a href="/products" className="hero-btn">
            Shop Now
          </a>
        </div>
      </section>

      {/* Recently Viewed Products */}
      {recentProducts && recentProducts.length > 0 && (
        <section className="recent-section">
          <div className="container">
            <h2>Recently Viewed</h2>
            <p className="section-subtitle">Products you've looked at</p>
            <RecentProducts products={recentProducts.slice(0, 8)} />
          </div>
        </section>
      )}

      <section className="featured-section">
        <div className="container">
          <h2>Featured Products</h2>
          <p className="section-subtitle">Check out our top-rated products</p>
          <ProductGrid products={featuredProducts} loading={loading} />
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🚚</span>
              <h3>Fast Shipping</h3>
              <p>Free shipping on orders over $100</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔒</span>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">↩️</span>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💬</span>
              <h3>24/7 Support</h3>
              <p>Dedicated customer service</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

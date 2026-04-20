import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart, FiEye } from 'react-icons/fi';
import { formatPrice } from '../utils/helpers';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, addToRecentProducts } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  // Generate random stock status
  const inStock = Math.random() > 0.2;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (inStock) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleViewDetails = (e) => {
    addToRecentProducts(product);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link 
        to={`/products/${product.id}`} 
        className="product-card"
        onClick={handleViewDetails}
      >
        <div className="product-card-image">
          <img src={product.image} alt={product.title} />
          {!inStock && <div className="stock-badge out-of-stock">Out of Stock</div>}
          {inStock && product.rating?.rate >= 4.5 && (
            <div className="stock-badge featured">Featured</div>
          )}
          <motion.div 
            className="product-card-overlay"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link 
              to={`/products/${product.id}`} 
              className="product-card-btn view-btn"
              onClick={handleViewDetails}
            >
              <FiEye /> View
            </Link>
          </motion.div>
        </div>
        <div className="product-card-content">
          <h3 className="product-card-title">{product.title}</h3>
          <div className="product-card-rating">
            <span className="stars">⭐ {product.rating?.rate || 'N/A'}</span>
            <span className="count">({product.rating?.count || 0})</span>
          </div>
          <p className="product-card-category">{product.category}</p>
          <div className="product-card-footer">
            <span className="product-card-price">{formatPrice(product.price)}</span>
            <div className="product-card-actions">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className={`product-card-btn cart-btn ${!inStock ? 'disabled' : ''}`}
                title={inStock ? "Add to Cart" : "Out of Stock"}
                disabled={!inStock}
              >
                <FiShoppingCart />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWishlistToggle}
                className={`product-card-btn wishlist-btn ${inWishlist ? 'active' : ''}`}
                title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <FiHeart />
              </motion.button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;

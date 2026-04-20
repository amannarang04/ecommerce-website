import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import { FiShoppingCart, FiX } from 'react-icons/fi';
import { formatPrice } from '../utils/helpers';
import '../styles/Wishlist.css';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <h1>My Wishlist</h1>
          <div className="empty-wishlist">
            <p>Your wishlist is empty</p>
            <Link to="/products" className="start-shopping-btn">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1>My Wishlist</h1>
        <p className="wishlist-count">{wishlistItems.length} items</p>

        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-card">
              <div className="wishlist-card-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="wishlist-card-content">
                <h3>{item.title}</h3>
                <p className="wishlist-category">{item.category}</p>

                <div className="wishlist-card-footer">
                  <span className="wishlist-price">{formatPrice(item.price)}</span>
                  <div className="wishlist-actions">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="wishlist-cart-btn"
                      title="Add to Cart"
                    >
                      <FiShoppingCart />
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="wishlist-remove-btn"
                      title="Remove from Wishlist"
                    >
                      <FiX />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="wishlist-actions-footer">
          <Link to="/products" className="continue-shopping-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;

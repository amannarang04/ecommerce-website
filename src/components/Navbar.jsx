import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiHome } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import '../styles/Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🛒 ShopHub
        </Link>

        <ul className="navbar-menu">
          <li>
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              <FiHome /> Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className={`nav-link ${isActive('/products') ? 'active' : ''}`}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/wishlist"
              className={`nav-link ${isActive('/wishlist') ? 'active' : ''}`}
            >
              <FiHeart /> Wishlist
            </Link>
          </li>
          <li>
            <Link
              to="/cart"
              className={`nav-link cart-link ${isActive('/cart') ? 'active' : ''}`}
            >
              <FiShoppingCart />
              Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

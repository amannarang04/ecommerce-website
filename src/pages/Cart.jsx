import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/helpers';
import '../styles/Cart.css';

const Cart = () => {
  const { cartItems, clearCart, calculateTotal, calculateTax } = useCart();
  const subtotal = calculateTotal();
  const tax = calculateTax();
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1>Shopping Cart</h1>
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <Link to="/products" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>

        <div className="cart-wrapper">
          {/* Cart Items */}
          <div className="cart-items-section">
            <div className="cart-items-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span></span>
            </div>

            <div className="cart-items-list">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {cartItems.length > 0 && (
              <button onClick={clearCart} className="clear-cart-btn">
                Clear Cart
              </button>
            )}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            
            <div className="summary-item">
              <span>Subtotal:</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            
            <div className="summary-item">
              <span>Tax (10%):</span>
              <span>{formatPrice(tax)}</span>
            </div>
            
            <div className="summary-item">
              <span>Shipping:</span>
              <span className="free">FREE</span>
            </div>

            <div className="summary-total">
              <span>Total:</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>

            <Link to="/products" className="continue-shopping-link">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

import React from 'react';
import { FiX, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';
import '../styles/CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart, updateCartQuantity } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      updateCartQuantity(item.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.title}</h4>
        <p className="cart-item-price">{formatPrice(item.price)} each</p>
      </div>
      <div className="cart-item-quantity">
        <button onClick={() => handleQuantityChange(item.quantity - 1)}>
          <FiMinus />
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => handleQuantityChange(item.quantity + 1)}>
          <FiPlus />
        </button>
      </div>
      <div className="cart-item-total">
        <p>{formatPrice(itemTotal)}</p>
      </div>
      <button onClick={handleRemove} className="cart-item-remove">
        <FiX />
      </button>
    </div>
  );
};

export default CartItem;

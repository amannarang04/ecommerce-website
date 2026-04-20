import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';
import '../styles/QuickViewModal.css';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="quick-view-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <button className="modal-close" onClick={onClose}>
              <FiX />
            </button>

            <div className="modal-content">
              <div className="modal-image">
                <img src={product.image} alt={product.title} />
              </div>

              <div className="modal-info">
                <h2>{product.title}</h2>
                <div className="modal-rating">
                  <span className="stars">⭐ {product.rating?.rate || 'N/A'}</span>
                  <span>({product.rating?.count || 0} reviews)</span>
                </div>

                <p className="modal-price">{formatPrice(product.price)}</p>
                <p className="modal-category">Category: {product.category}</p>

                <p className="modal-description">{product.description}</p>

                <div className="modal-actions">
                  <div className="quantity-selector">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                    <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))} />
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>

                  <button className="modal-add-btn" onClick={handleAddToCart}>
                    <FiShoppingCart /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;

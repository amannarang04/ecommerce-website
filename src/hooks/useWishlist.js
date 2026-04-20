import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const useWishlist = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useWishlist must be used within CartProvider');
  }
  return {
    wishlistItems: context.wishlistItems,
    addToWishlist: context.addToWishlist,
    removeFromWishlist: context.removeFromWishlist,
    isInWishlist: context.isInWishlist,
  };
};
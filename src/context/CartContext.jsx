import React, { createContext, useState, useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';

export const CartContext = createContext();

// Configuration from environment or defaults
const CART_STORAGE_KEY = 'ecommerce_cart';
const WISHLIST_STORAGE_KEY = 'ecommerce_wishlist';
const RECENT_STORAGE_KEY = 'ecommerce_recent_products';
// eslint-disable-next-line no-unused-vars
const TAX_RATE = parseFloat(process.env.REACT_APP_TAX_RATE || 0.1);
// eslint-disable-next-line no-unused-vars
const FREE_SHIPPING_THRESHOLD = parseFloat(process.env.REACT_APP_FREE_SHIPPING_THRESHOLD || 100);
const RECENT_PRODUCTS_LIMIT = 5;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const savedRecent = localStorage.getItem(RECENT_STORAGE_KEY);

    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }

    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Failed to load wishlist from localStorage:', error);
      }
    }

    if (savedRecent) {
      try {
        setRecentProducts(JSON.parse(savedRecent));
      } catch (error) {
        console.error('Failed to load recent products from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Save recent products to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentProducts));
  }, [recentProducts]);

  // Add to recent products
  const addToRecentProducts = useCallback((product) => {
    setRecentProducts((prevItems) => {
      const filtered = prevItems.filter((item) => item.id !== product.id);
      return [product, ...filtered].slice(0, RECENT_PRODUCTS_LIMIT);
    });
  }, []);

  // Add to Cart
  const addToCart = useCallback((product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    toast.success(`${product.title.substring(0, 20)}... added to cart!`, {
      position: 'bottom-right',
      autoClose: 2000,
    });
  }, []);

  // Remove from Cart
  const removeFromCart = useCallback((productId) => {
    setCartItems((prevItems) => {
      const item = prevItems.find((i) => i.id === productId);
      if (item) {
        toast.info(`${item.title.substring(0, 20)}... removed from cart`, {
          position: 'bottom-right',
          autoClose: 2000,
        });
      }
      return prevItems.filter((item) => item.id !== productId);
    });
  }, []);

  // Update Cart Quantity
  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  }, [removeFromCart]);

  // Clear Cart
  const clearCart = useCallback(() => {
    setCartItems([]);
    toast.info('Cart cleared', {
      position: 'bottom-right',
      autoClose: 2000,
    });
  }, []);

  // Add to Wishlist
  const addToWishlist = useCallback((product) => {
    setWishlistItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        toast.info('Already in wishlist!', { position: 'bottom-right', autoClose: 2000 });
        return prevItems;
      }
      toast.success(`${product.title.substring(0, 20)}... added to wishlist!`, {
        position: 'bottom-right',
        autoClose: 2000,
      });
      return [...prevItems, product];
    });
  }, []);

  // Remove from Wishlist
  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prevItems) => {
      const item = prevItems.find((i) => i.id === productId);
      if (item) {
        toast.info(`${item.title.substring(0, 20)}... removed from wishlist`, {
          position: 'bottom-right',
          autoClose: 2000,
        });
      }
      return prevItems.filter((item) => item.id !== productId);
    });
  }, []);

  // Check if item is in wishlist
  const isInWishlist = useCallback((productId) => {
    return wishlistItems.some((item) => item.id === productId);
  }, [wishlistItems]);

  // Calculate total price
  const calculateTotal = useCallback(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  // Calculate tax (based on configured rate)
  const calculateTax = useCallback(() => {
    return calculateTotal() * TAX_RATE;
  }, [calculateTotal]);

  // Get cart item count
  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = calculateTotal();

  const value = {
    cartItems,
    wishlistItems,
    recentProducts,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    calculateTotal,
    calculateTax,
    getCartCount,
    addToRecentProducts,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

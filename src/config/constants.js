/**
 * Application Configuration
 * Central location for all app constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'https://fakestoreapi.com',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Cart & Checkout Configuration
export const CART_CONFIG = {
  TAX_RATE: parseFloat(process.env.REACT_APP_TAX_RATE || 0.1),
  FREE_SHIPPING_THRESHOLD: parseFloat(process.env.REACT_APP_FREE_SHIPPING_THRESHOLD || 100),
  RECENT_PRODUCTS_LIMIT: 5,
};

// Debounce Configuration
export const DEBOUNCE_CONFIG = {
  SEARCH_MS: parseInt(process.env.REACT_APP_SEARCH_DEBOUNCE_MS || 300),
  FILTER_MS: parseInt(process.env.REACT_APP_FILTER_DEBOUNCE_MS || 300),
};

// Feature Flags
export const FEATURES = {
  ENABLE_ANALYTICS: process.env.REACT_APP_ENABLE_ANALYTICS === 'true',
  ENABLE_LOGGING: process.env.REACT_APP_ENABLE_LOGGING === 'true',
};

// localStorage Keys
export const STORAGE_KEYS = {
  CART: 'ecommerce_cart',
  WISHLIST: 'ecommerce_wishlist',
  RECENT_PRODUCTS: 'ecommerce_recent_products',
  USER_PREFERENCES: 'ecommerce_user_preferences',
};

// Toast Configuration
export const TOAST_CONFIG = {
  POSITION: 'bottom-right',
  AUTO_CLOSE: 2000,
  HIDE_PROGRESS_BAR: false,
  CLOSE_ON_CLICK: true,
  PAUSE_ON_HOVER: true,
};

// Product Price Ranges
export const PRICE_RANGES = [
  { label: '$0 - $100', min: 0, max: 100 },
  { label: '$100 - $500', min: 100, max: 500 },
  { label: '$500 - $1000', min: 500, max: 1000 },
  { label: '$1000+', min: 1000, max: Infinity },
];

// Rating Options
export const RATING_OPTIONS = [
  { value: 0, label: 'All Ratings' },
  { value: 4, label: '⭐⭐⭐⭐+' },
  { value: 3, label: '⭐⭐⭐+' },
  { value: 2, label: '⭐⭐+' },
  { value: 1, label: '⭐+' },
];

// Sorting Options
export const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-low-high' },
  { label: 'Price: High to Low', value: 'price-high-low' },
  { label: 'Rating', value: 'rating' },
];

// Error Messages
export const ERROR_MESSAGES = {
  FETCH_PRODUCTS: 'Failed to fetch products. Please try again later.',
  FETCH_PRODUCT: 'Failed to fetch product details. Please try again.',
  FETCH_CATEGORIES: 'Failed to fetch categories.',
  API_ERROR: 'An error occurred while communicating with the server.',
  VALIDATION_ERROR: 'Please fill in all required fields correctly.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  ADDED_TO_CART: 'Added to cart!',
  REMOVED_FROM_CART: 'Removed from cart',
  ADDED_TO_WISHLIST: 'Added to wishlist!',
  REMOVED_FROM_WISHLIST: 'Removed from wishlist',
  ORDER_PLACED: 'Order placed successfully!',
  CART_CLEARED: 'Cart cleared',
};

// Regex Patterns
export const PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[\d\s\-\+\(\)]+$/,
  CARD_NUMBER: /^\d{16}$/,
  EXPIRY_DATE: /^\d{2}\/\d{2}$/,
  CVV: /^\d{3}$/,
  ZIPCODE: /^\d{5}(-\d{4})?$/,
};

export default {
  API_CONFIG,
  CART_CONFIG,
  DEBOUNCE_CONFIG,
  FEATURES,
  STORAGE_KEYS,
  TOAST_CONFIG,
  PRICE_RANGES,
  RATING_OPTIONS,
  SORT_OPTIONS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  PATTERNS,
};

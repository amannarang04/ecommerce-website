/**
 * Test Utilities
 * Common functions for testing
 */

import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { CartProvider } from '../context/CartContext';

/**
 * Custom render function that includes providers
 */
export const renderWithProviders = (component, options = {}) => {
  const Wrapper = ({ children }) => (
    <Router>
      <CartProvider>
        {children}
      </CartProvider>
    </Router>
  );

  return render(component, { wrapper: Wrapper, ...options });
};

/**
 * Mock product data
 */
export const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 29.99,
  description: 'This is a test product',
  category: 'electronics',
  image: 'https://via.placeholder.com/200',
  rating: {
    rate: 4.5,
    count: 100,
  },
};

/**
 * Mock products array
 */
export const mockProducts = [
  mockProduct,
  {
    id: 2,
    title: 'Test Product 2',
    price: 49.99,
    description: 'Another test product',
    category: 'clothing',
    image: 'https://via.placeholder.com/200',
    rating: { rate: 4.0, count: 50 },
  },
  {
    id: 3,
    title: 'Test Product 3',
    price: 19.99,
    description: 'Third test product',
    category: 'home',
    image: 'https://via.placeholder.com/200',
    rating: { rate: 3.5, count: 30 },
  },
];

/**
 * Mock cart item
 */
export const mockCartItem = {
  ...mockProduct,
  quantity: 2,
};

/**
 * Mock API response
 */
export const mockApiResponse = {
  products: mockProducts,
  categories: ['electronics', 'clothing', 'home', 'jewelry'],
};

/**
 * Wait for async operations
 */
export const waitFor = (callback, options = {}) => {
  const { timeout = 3000 } = options;
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const checkInterval = setInterval(() => {
      try {
        callback();
        clearInterval(checkInterval);
        resolve();
      } catch (error) {
        if (Date.now() - startTime > timeout) {
          clearInterval(checkInterval);
          reject(error);
        }
      }
    }, 50);
  });
};

/**
 * Mock localStorage
 */
export const mockLocalStorage = () => {
  const store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      Object.keys(store).forEach((key) => delete store[key]);
    },
  };
};

/**
 * Mock fetch API
 */
export const mockFetch = (data, options = {}) => {
  const { status = 200, delay = 0 } = options;
  return jest.fn(() =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: status === 200,
          status,
          json: async () => data,
          text: async () => JSON.stringify(data),
        });
      }, delay);
    })
  );
};

export default {
  renderWithProviders,
  mockProduct,
  mockProducts,
  mockCartItem,
  mockApiResponse,
  waitFor,
  mockLocalStorage,
  mockFetch,
};

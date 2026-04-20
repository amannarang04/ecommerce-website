import axios from 'axios';

// Get API URL from environment or use default
const API_URL = process.env.REACT_APP_API_URL || 'https://fakestoreapi.com';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    if (process.env.REACT_APP_ENABLE_LOGGING === 'true') {
      console.log(`[API] ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (process.env.REACT_APP_ENABLE_LOGGING === 'true') {
      console.error('[API Error]', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Fetch all products
 * @returns {Promise<Array>} List of products
 */
export const fetchAllProducts = async () => {
  try {
    const response = await apiClient.get('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

/**
 * Fetch product by ID
 * @param {number} id - Product ID
 * @returns {Promise<Object>} Product data
 */
export const fetchProductById = async (id) => {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
};

/**
 * Fetch all categories
 * @returns {Promise<Array>} List of categories
 */
export const fetchCategories = async () => {
  try {
    const response = await apiClient.get('/products/categories');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

/**
 * Fetch products by category
 * @param {string} category - Category name
 * @returns {Promise<Array>} List of products in category
 */
export const fetchProductsByCategory = async (category) => {
  try {
    const response = await apiClient.get(`/products/category/${category}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching products for category ${category}:`, error);
    throw error;
  }
};

/**
 * Health check for API connectivity
 * @returns {Promise<boolean>} API is reachable
 */
export const checkApiHealth = async () => {
  try {
    const response = await apiClient.get('/products', { timeout: 5000 });
    return response.status === 200;
  } catch (error) {
    console.warn('API health check failed:', error.message);
    return false;
  }
};

export default apiClient;

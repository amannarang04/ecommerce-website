/**
 * Helper Functions Tests
 */

import {
  formatPrice,
  formatRating,
  truncateText,
  filterProductsBySearch,
  filterProductsByPrice,
  sortProducts,
  getPriceRanges,
} from '../helpers';

describe('Helper Functions', () => {
  describe('formatPrice', () => {
    it('formats price with USD currency', () => {
      const result = formatPrice(29.99);
      expect(result).toMatch(/29\.99/);
      expect(result).toMatch(/\$/);
    });

    it('handles zero price', () => {
      const result = formatPrice(0);
      expect(result).toMatch(/0/);
    });

    it('handles large prices', () => {
      const result = formatPrice(1000.99);
      expect(result).toMatch(/1,000\.99/);
    });
  });

  describe('formatRating', () => {
    it('rounds rating to one decimal', () => {
      const result = formatRating(4.567);
      expect(result).toBe(4.6);
    });

    it('handles exact decimals', () => {
      const result = formatRating(4.5);
      expect(result).toBe(4.5);
    });
  });

  describe('truncateText', () => {
    it('truncates text longer than limit', () => {
      const text = 'This is a very long text that should be truncated';
      const result = truncateText(text, 20);
      expect(result).toHaveLength(23); // 20 + '...'
      expect(result).toMatch(/\.\.\.$/);
    });

    it('does not truncate text shorter than limit', () => {
      const text = 'Short text';
      const result = truncateText(text, 50);
      expect(result).toBe(text);
    });

    it('uses default limit of 50', () => {
      const text = 'a'.repeat(51);
      const result = truncateText(text);
      expect(result).toHaveLength(53); // 50 + '...'
    });
  });

  describe('filterProductsBySearch', () => {
    const products = [
      { title: 'Laptop', description: 'High performance laptop' },
      { title: 'Mouse', description: 'Wireless mouse' },
      { title: 'Keyboard', description: 'Mechanical keyboard' },
    ];

    it('filters products by title', () => {
      const result = filterProductsBySearch(products, 'Laptop');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Laptop');
    });

    it('filters products by description', () => {
      const result = filterProductsBySearch(products, 'Wireless');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Mouse');
    });

    it('is case insensitive', () => {
      const result = filterProductsBySearch(products, 'laptop');
      expect(result).toHaveLength(1);
    });

    it('returns all products with empty search term', () => {
      const result = filterProductsBySearch(products, '');
      expect(result).toHaveLength(3);
    });

    it('returns empty array with no matches', () => {
      const result = filterProductsBySearch(products, 'Nonexistent');
      expect(result).toHaveLength(0);
    });
  });

  describe('filterProductsByPrice', () => {
    const products = [
      { price: 10 },
      { price: 50 },
      { price: 100 },
      { price: 500 },
      { price: 1000 },
    ];

    it('filters products within price range', () => {
      const result = filterProductsByPrice(products, 40, 150);
      expect(result).toHaveLength(2);
      expect(result[0].price).toBe(50);
      expect(result[1].price).toBe(100);
    });

    it('includes boundary prices', () => {
      const result = filterProductsByPrice(products, 100, 100);
      expect(result).toHaveLength(1);
      expect(result[0].price).toBe(100);
    });

    it('handles infinity as max price', () => {
      const result = filterProductsByPrice(products, 500, Infinity);
      expect(result).toHaveLength(2);
    });
  });

  describe('sortProducts', () => {
    const products = [
      { price: 100, rating: { rate: 4.5 }, id: 1 },
      { price: 50, rating: { rate: 4.0 }, id: 2 },
      { price: 150, rating: { rate: 5.0 }, id: 3 },
    ];

    it('sorts by price low to high', () => {
      const result = sortProducts(products, 'price-low-high');
      expect(result[0].price).toBe(50);
      expect(result[1].price).toBe(100);
      expect(result[2].price).toBe(150);
    });

    it('sorts by price high to low', () => {
      const result = sortProducts(products, 'price-high-low');
      expect(result[0].price).toBe(150);
      expect(result[1].price).toBe(100);
      expect(result[2].price).toBe(50);
    });

    it('sorts by rating', () => {
      const result = sortProducts(products, 'rating');
      expect(result[0].rating.rate).toBe(5.0);
      expect(result[1].rating.rate).toBe(4.5);
      expect(result[2].rating.rate).toBe(4.0);
    });

    it('returns original array for unknown sort', () => {
      const result = sortProducts(products, 'unknown');
      expect(result).toEqual(products);
    });
  });

  describe('getPriceRanges', () => {
    it('returns array of price ranges', () => {
      const result = getPriceRanges();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(4);
    });

    it('has correct price range format', () => {
      const result = getPriceRanges();
      result.forEach((range) => {
        expect(range).toHaveProperty('label');
        expect(range).toHaveProperty('min');
        expect(range).toHaveProperty('max');
      });
    });

    it('first range starts at 0', () => {
      const result = getPriceRanges();
      expect(result[0].min).toBe(0);
    });

    it('last range has infinity as max', () => {
      const result = getPriceRanges();
      expect(result[result.length - 1].max).toBe(Infinity);
    });
  });
});

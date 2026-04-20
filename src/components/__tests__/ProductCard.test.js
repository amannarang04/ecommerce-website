/**
 * ProductCard Component Tests
 */

import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import ProductCard from '../ProductCard';
import { renderWithProviders, mockProduct } from '../../utils/testUtils';

describe('ProductCard Component', () => {
  it('renders product card with correct information', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
  });

  it('displays product image', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    const image = screen.getByAltText(mockProduct.title);
    expect(image).toBeInTheDocument();
    expect(image.src).toBe(mockProduct.image);
  });

  it('displays rating correctly', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText(mockProduct.rating.rate.toString())).toBeInTheDocument();
  });

  it('has add to cart button', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    const addButton = screen.getByRole('button', { name: /shopping/i });
    expect(addButton).toBeInTheDocument();
  });

  it('has wishlist button', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    const wishlistButton = screen.getAllByRole('button').find(btn => 
      btn.querySelector('[class*="wishlist"]')
    );
    expect(wishlistButton).toBeInTheDocument();
  });

  it('product card is clickable and links to product details', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', `/products/${mockProduct.id}`);
  });

  it('displays featured badge for high-rated products', () => {
    const highRatedProduct = {
      ...mockProduct,
      rating: { rate: 4.8, count: 200 },
    };
    
    renderWithProviders(<ProductCard product={highRatedProduct} />);
    expect(screen.getByText('Featured')).toBeInTheDocument();
  });
});

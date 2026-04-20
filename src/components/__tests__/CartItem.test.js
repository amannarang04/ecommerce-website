/**
 * CartItem Component Tests
 */

import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import CartItem from '../CartItem';
import { renderWithProviders, mockCartItem } from '../../utils/testUtils';

describe('CartItem Component', () => {
  let mockRemoveFromCart;
  let mockUpdateCartQuantity;

  beforeEach(() => {
    mockRemoveFromCart = jest.fn();
    mockUpdateCartQuantity = jest.fn();
  });

  // Mock useCart hook
  jest.mock('../../hooks/useCart', () => ({
    useCart: () => ({
      removeFromCart: mockRemoveFromCart,
      updateCartQuantity: mockUpdateCartQuantity,
    }),
  }));

  it('renders cart item with product information', () => {
    renderWithProviders(<CartItem item={mockCartItem} />);
    
    expect(screen.getByText(mockCartItem.title)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(mockCartItem.price.toString()))).toBeInTheDocument();
  });

  it('displays product image', () => {
    renderWithProviders(<CartItem item={mockCartItem} />);
    
    const image = screen.getByAltText(mockCartItem.title);
    expect(image).toBeInTheDocument();
    expect(image.src).toBe(mockCartItem.image);
  });

  it('displays quantity', () => {
    renderWithProviders(<CartItem item={mockCartItem} />);
    
    expect(screen.getByText(mockCartItem.quantity.toString())).toBeInTheDocument();
  });

  it('has quantity adjustment buttons', () => {
    renderWithProviders(<CartItem item={mockCartItem} />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(2); // Minus and Plus buttons + Remove
  });

  it('has remove button', () => {
    renderWithProviders(<CartItem item={mockCartItem} />);
    
    const removeButton = screen.getByRole('button', { name: /x/i });
    expect(removeButton).toBeInTheDocument();
  });

  it('calculates total price correctly', () => {
    const expectedTotal = (mockCartItem.price * mockCartItem.quantity).toFixed(2);
    renderWithProviders(<CartItem item={mockCartItem} />);
    
    const totalText = screen.getByText(new RegExp(expectedTotal));
    expect(totalText).toBeInTheDocument();
  });
});

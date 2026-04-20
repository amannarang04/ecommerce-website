/**
 * SearchBar Component Tests
 */

import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar';

describe('SearchBar Component', () => {
  let mockOnSearch;

  beforeEach(() => {
    mockOnSearch = jest.fn();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders search input', () => {
    const { getByPlaceholderText } = render(<SearchBar onSearch={mockOnSearch} />);
    expect(getByPlaceholderText(/search products/i)).toBeInTheDocument();
  });

  it('updates input value on change', () => {
    const { getByPlaceholderText } = render(<SearchBar onSearch={mockOnSearch} />);
    const input = getByPlaceholderText(/search products/i);
    
    fireEvent.change(input, { target: { value: 'test' } });
    expect(input.value).toBe('test');
  });

  it('calls onSearch with debounced value', () => {
    const { getByPlaceholderText } = render(<SearchBar onSearch={mockOnSearch} />);
    const input = getByPlaceholderText(/search products/i);
    
    fireEvent.change(input, { target: { value: 'laptop' } });
    
    expect(mockOnSearch).not.toHaveBeenCalled();
    
    jest.advanceTimersByTime(300);
    expect(mockOnSearch).toHaveBeenCalledWith('laptop');
  });

  it('displays clear button when input has value', () => {
    const { getByPlaceholderText, getByText } = render(<SearchBar onSearch={mockOnSearch} />);
    const input = getByPlaceholderText(/search products/i);
    
    fireEvent.change(input, { target: { value: 'test' } });
    expect(getByText('✕')).toBeInTheDocument();
  });

  it('clears search on clear button click', () => {
    const { getByPlaceholderText, getByText } = render(<SearchBar onSearch={mockOnSearch} />);
    const input = getByPlaceholderText(/search products/i);
    
    fireEvent.change(input, { target: { value: 'test' } });
    fireEvent.click(getByText('✕'));
    
    expect(input.value).toBe('');
  });

  it('accepts custom placeholder', () => {
    const { getByPlaceholderText } = render(
      <SearchBar onSearch={mockOnSearch} placeholder="Find items..." />
    );
    expect(getByPlaceholderText('Find items...')).toBeInTheDocument();
  });
});

// Import render at component level
import { render } from '@testing-library/react';

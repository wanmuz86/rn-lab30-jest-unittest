import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { CartScreen } from './CartScreen';

describe('CartScreen UI', () => {
  test('shows initial empty cart', () => {
    const { getByTestId } = render(<CartScreen />);

    expect(getByTestId('cart-count')).toHaveTextContent('Items: 0');
    expect(getByTestId('cart-total')).toHaveTextContent('Total: RM 0');
  });

  test('adds item when button is pressed', () => {
    const { getByTestId } = render(<CartScreen />);

    const addButton = getByTestId('add-item-button');

    fireEvent.press(addButton);

    expect(getByTestId('cart-count')).toHaveTextContent('Items: 1');
    expect(getByTestId('cart-total')).toHaveTextContent('Total: RM 10');
  });

  test('adds multiple items and updates total correctly', () => {
    const { getByTestId } = render(<CartScreen />);

    const addButton = getByTestId('add-item-button');

    fireEvent.press(addButton);
    fireEvent.press(addButton);
    fireEvent.press(addButton);

    expect(getByTestId('cart-count')).toHaveTextContent('Items: 3');
    expect(getByTestId('cart-total')).toHaveTextContent('Total: RM 30');
  });
});

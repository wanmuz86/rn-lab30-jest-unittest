import { addItem, removeItem, calculateTotal } from './cart.utils';

describe('Cart Utilities', () => {
  test('adds item to cart', () => {
    const cart = [];
    const item = { id: 1, price: 10 };

    const result = addItem(cart, item);

    expect(result.length).toBe(1);
    expect(result[0]).toEqual(item);
  });

  test('removes item from cart', () => {
    const cart = [
      { id: 1, price: 10 },
      { id: 2, price: 20 },
    ];

    const result = removeItem(cart, 1);

    expect(result.length).toBe(1);
    expect(result[0].id).toBe(2);
  });

  test('calculates total price', () => {
    const cart = [
      { price: 10 },
      { price: 20 },
    ];

    expect(calculateTotal(cart)).toBe(30);
  });
});

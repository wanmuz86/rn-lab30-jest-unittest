export function addItem(cart, item) {
  return [...cart, item];
}

export function removeItem(cart, id) {
  return cart.filter(item => item.id !== id);
}

export function calculateTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

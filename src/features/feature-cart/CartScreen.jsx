import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import { addItem, calculateTotal } from './cart.utils';

export function CartScreen() {
  const [cart, setCart] = useState([]);

  const handleAddItem = () => {
    const newItem = { id: cart.length + 1, price: 10 };
    setCart(prev => addItem(prev, newItem));
  };

  const total = calculateTotal(cart);

  return (
    <View style={styles.container}>
      <Text testID="cart-title" style={styles.title}>
        My Cart
      </Text>

      <Button
        title="Add Item"
        onPress={handleAddItem}
        testID="add-item-button"
      />

      <Text testID="cart-count" style={styles.count}>
        Items in cart: {cart.length}
      </Text>

      <Text testID="cart-total" style={styles.total}>
        Total: RM {total}
      </Text>

      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{`Item #${item.id} - RM ${item.price}`}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    marginBottom: 12,
  },
  count: {
    marginTop: 8,
  },
  total: {
    marginTop: 4,
    fontWeight: 'bold',
  },
});

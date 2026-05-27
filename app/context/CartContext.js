"use client";

import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  
  const addToCart = (item, options = {}) => {
    setCart((prevCart) => {
      // Create a unique key based on item ID and selected options
      const cartItemId = `${item.id}-${JSON.stringify(options)}`;
      const existingItem = prevCart.find((cartItem) => cartItem.cartItemId === cartItemId);
      
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.cartItemId === cartItemId
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, cartItemId, quantity: 1, options }];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      let itemPrice = item.price;
      // Add option prices if they exist
      if (item.options?.supplementPrice) {
        itemPrice += item.options.supplementPrice;
      }
      return total + (itemPrice * item.quantity);
    }, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

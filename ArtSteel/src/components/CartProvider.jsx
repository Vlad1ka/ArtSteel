import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const onAddToCart = (obj) => {
    setCartItems((cartItems) => {
      const existingItem = cartItems.find(item => (item.name === obj.name && item.price === obj.price));
      if (existingItem) {
        return cartItems.map(item =>
          (item.name === obj.name && item.price === obj.price)
            ? { ...item, cardCount: item.cardCount + 1 } 
            : item
        );
      }
      return [...cartItems, { ...obj, cardCount: 1 }];
    });
  };

  const onIncrease = (name, price) => {
    setCartItems((cartItems) => 
      cartItems.map(item => 
        (item.name === name && item.price === price)
          ? { ...item, cardCount: item.cardCount + 1 } 
          : item
      )
    );
  };

  const onDecrease = (name, price) => {
    setCartItems((cartItems) => 
      cartItems.map(item => 
        (item.name === name && item.price === price)
          ? { ...item, cardCount: Math.max(item.cardCount - 1, 1) } 
          : item
      )
    );
  };

  const onRemove = (name, price) => {
    setCartItems((cartItems) => cartItems.filter(item => !(item.name === name && item.price === price)));
  };

  return (
    <CartContext.Provider value={{ cartItems, onAddToCart, onIncrease, onDecrease, onRemove }}>
      {children}
    </CartContext.Provider>
  );
};
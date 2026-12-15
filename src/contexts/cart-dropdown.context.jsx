import { createContext, useState } from 'react';

export const CartDropdownContext = createContext({
  active: false,
  setActive: () => {},
  cartItems: [],
  AddItemToCart: [],
});

const addCartItem = (cartItems, productToAdd) => {
  // 1. Controllo se il prodotto è già nel carrello
  const existingCartItem = cartItems.find(
    (cartItem) => cartItem.id === productToAdd.id // oppure .name se usi name
  );
  // 2. Se esiste già, restituisco un nuovo array incrementando solo la sua quantity
  if (existingCartItem) {
    return cartItems.map((cartItem) =>
      cartItem.id === productToAdd.id
        ? { ...cartItem, quantity: cartItem.quantity + 1 }
        : cartItem
    );
  }
  // 3. Se NON esiste, restituisco un nuovo array con in fondo il nuovo prodotto a quantity: 1
  return [...cartItems, { ...productToAdd, quantity: 1 }];
};

export const DropDownProvider = ({ children }) => {
  const [active, setActive] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const addItemToCart = (productToAdd) => {
    setCartItems(addCartItem(cartItems, productToAdd));
  };
  const value = { active, setActive, addItemToCart, cartItems };
  return (
    <CartDropdownContext.Provider value={value}>
      {children}
    </CartDropdownContext.Provider>
  );
};

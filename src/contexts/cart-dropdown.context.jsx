import { createContext, useState } from 'react';

export const CartDropdownContext = createContext({
  active: false,
  setActive: () => {},
});

export const DropDownProvider = ({ children }) => {
  const [active, setActive] = useState(false);
  const value = { active, setActive };

  return (
    <CartDropdownContext.Provider value={value}>
      {children}
    </CartDropdownContext.Provider>
  );
};

import { ReactComponent as ShoppingIcon } from './../../assets/shopping-bag.svg';
import { useContext } from 'react';
import { CartDropdownContext } from '../../contexts/cart-dropdown.context';

import './cart-icon.styles.scss';

const CartIcon = () => {
  const { setActive } = useContext(CartDropdownContext);
  const handleClick = () => {
    setActive((prev) => !prev);
  };
  return (
    <div className="cart-icon-container" onClick={handleClick}>
      <ShoppingIcon className="shopping-icon" />
      <span className="item-count">0</span>
    </div>
  );
};

export default CartIcon;

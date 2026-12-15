import './cart-dropdown.styles.scss';
import { useContext } from 'react';
import { CartDropdownContext } from './../../contexts/cart-dropdown.context';
import Button from './../../components/button/button.component';
import CartItems from './../../components/cart-items/cart-items.component';

const CartDropdown = () => {
  const { cartItems } = useContext(CartDropdownContext);
  return (
    <div className="cart-dropdown-container">
      <div className="cart-items">
        {cartItems.map((item) => {
          return <CartItems key={item.id} cartItems={item} />;
        })}
      </div>
      <Button>Go to Check Out</Button>
    </div>
  );
};

export default CartDropdown;

import './cart-dropdown.styles.scss';
import Button from './../../components/button/button.component';

const CartDropdown = () => {
  return (
    <div className="cart-dropdown-container">
      <div className="cart-items" />
      <Button>Go to Check Out</Button>
    </div>
  );
};

export default CartDropdown;

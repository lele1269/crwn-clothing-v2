import './cart-items.styles.scss';

const CartItems = ({ cartItems }) => {
  const { name, quantity } = cartItems;
  return (
    <div>
      <h2>{name}</h2>
      <span>{quantity}</span>
    </div>
  );
};

export default CartItems;

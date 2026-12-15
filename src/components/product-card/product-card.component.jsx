import './product-card.styles.scss';
import { useContext } from 'react';
import { CartDropdownContext } from '../../contexts/cart-dropdown.context';
import Button from './../../components/button/button.component';

const ProductCard = ({ product }) => {
  const { name, imageUrl, price } = product;
  const { addItemToCart } = useContext(CartDropdownContext);

  const productToBeAdded = () => {
    addItemToCart(product);
  };
  return (
    <div className="product-card-container">
      <img src={imageUrl} alt={`${name}`} />
      <div className="footer">
        <span className="name"> {name} </span>
        <span className="price"> {price} </span>
      </div>
      <Button buttonType="inverted" onClick={productToBeAdded}>
        Add to Cart
      </Button>
    </div>
  );
};

export default ProductCard;

import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart } = useCart();

  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={() => addToCart(product)}>Add to Cart</button>

      <button onClick={() => removeFromCart(product.id)}>Remove</button>
    </div>
  );
};

export default ProductCard

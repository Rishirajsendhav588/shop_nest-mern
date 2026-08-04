import { useParams } from "react-router-dom";

function ProductDetails({ products = [], addToCart }) {
  const { id } = useParams();

  const product = products.find((item) => item._id === id);

  if (!product) {
    return <h2>Loading Product...</h2>;
  }

  return (
    <div className="details">

      <img
        src={`http://localhost:5000/uploads/${product.image}`}
        alt={product.name}
        width="300"
        height="300"
        style={{ objectFit: "cover", borderRadius: "10px" }}
      />

      <h1>{product.name}</h1>

      <h3>₹{Number(product.price).toFixed(2)}</h3>

      <p>{product.description}</p>

      <button onClick={() => addToCart(product)}>
        Add To Cart
      </button>

    </div>
  );
}

export default ProductDetails;